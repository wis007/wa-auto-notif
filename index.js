import { makeWASocket, useMultiFileAuthState } from '@whiskeysockets/baileys';
import pino from 'pino';
import qrcode from 'qrcode-terminal';
import express from 'express';

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

let socket = null; // Variable globale pour stocker la socket

/* 
    TODO:
Route GET pour vérifier le statut du serveur, voir qsi un messages est deja envoyer et obtenir des infos. le tout sera dans une db locale ou gratuite à concevoir plus tard */
app.get('/', (req, res) => {
    try {
        console.log("Requête GET / reçue avec les paramètres:", req.query);
        if(!req.query.num) {
            return res.status(200).json({reponse : `Le paramètre 'num' est manquant. Serveur en ligne.`});
        }else if(req.query.num === "") {
            return res.json({reponse : `Serveur en ligne. Numero reçu: ${req.query.num}`});
        }else if(req.query.num && req.query.num.length > 0) {
            return res.json({reponse : `Serveur en ligne. Numero reçu: ${req.query.num}`});
        }else{
            return res.json({reponse : `Serveur en ligne. Envoyez un message en paramètre 'num' pour le faire envoyer via WhatsApp.`});
        }
    } catch (error) {
        console.log("Erreur dans la requête GET / :", error);
        return res.status(500).send({ error: "Erreur interne du serveur." });
    }
});

app.post('/send', async (req, res) => {
    console.log("Req Body : ", req.body)
    const { num, message } = req.body;
    
    if(!num || !message) {
        return res.status(400).send({ error: "Paramètres 'num' et 'message' requis." });
    }else if(isNaN(num)) {
        return res.status(400).send({ error: "Le paramètre 'num' doit être un numéro valide (ex:22898392334)." });
    }else{
        try {
            if(!socket) {
                return res.status(500).send({ error: "Socket WhatsApp non initialisée." });
            }
            await socket.sendMessage(num + "@s.whatsapp.net", { text: message });
            return res.send({ status: "Message envoyé avec succès." });
        } catch (error) {
            console.error("Erreur lors de l'envoi du message:", error);
            return res.status(500).send({ error: "Erreur lors de l'envoi du message." });
        }
    }
});

async function connectWhatsapp() {
    console.log("Initialisation pour se connecter à mon compte...");
    const auth = await useMultiFileAuthState("session");
    socket = makeWASocket({
        browser: ["WisBrowser", "", ""],
        auth: auth.state,
        logger: pino({ level: "silent" }),
    });

    socket.ev.on("creds.update", auth.saveCreds);
    socket.ev.on("connection.update", async ({ connection, qr }) => {
        if (connection === "open") {
            console.log("Auto notif Bot Operationel ✅");
        } else if (qr) {
            qrcode.generate(qr, { small: true });
        } else if (connection === "close") {
            console.log("Connexion fermé. En attente de reconnexion...");
            await connectWhatsapp();
        }
    });

    socket.ev.on("messages.upsert", async ({ messages, type }) => {
        const chat = messages[0];
        if (chat.key.fromMe) return;
    });
}

// Initialiser WhatsApp AVANT de démarrer le serveur
await connectWhatsapp();

app.listen(PORT, () => {
    console.log(`Serveur en écoute sur le port ${PORT}`);
});
