# Hardtek — Site vitrine IT (Suisse)

## Original Problem Statement
Site web moderne, professionnel et responsive pour "Hardtek" — entreprise IT suisse (Orbe).
Services: réparation PC, optimisation, suppression de virus, configuration, montage PC, vente PC/smartphones/accessoires.
Palette: orange chaleureux + brun foncé (adaptée au logo).

## User Personas
- Particuliers avec problèmes informatiques (virus, lenteur)
- Professionnels cherchant setup/configuration
- Clients souhaitant acheter un PC/smartphone ou un montage sur mesure

## Tech Stack
- Frontend: React 19 + Tailwind CSS + lucide-react + sonner (toast)
- Backend: FastAPI + MongoDB (motor)
- Single-page scrollable marketing site

## Implemented (2026-04-18)
- One-page site avec 6 sections: Hero, Services, À propos, Témoignages, Contact, Footer
- Multilingue FR / EN / PT (persisté en localStorage)
- Bouton WhatsApp flottant (+41 76 524 11 66)
- Formulaire de contact -> POST /api/contact (stocké en MongoDB)
- Listing (interne) GET /api/contact sans leak `_id`
- Logo Hardtek (image) dans header & footer, slogan "Votre PC, notre priorité"
- Réseaux: Instagram @hardtekoff, TikTok @hardtekofficiel
- Services: Réparation & maintenance, Configuration & montage (inclut Montage PC sur mesure), Vente
- Témoignages fictifs 5★ (4 cartes)
- Coordonnées: Rue des Terreaux 11, 1350 Orbe (Suisse), hardtek.officiel@outlook.com

## API
- GET  /api/           -> health
- POST /api/contact    -> create contact message (name/email/service?/message)
- GET  /api/contact    -> list messages

## P1 Backlog
- Panel admin pour consulter les messages de contact
- Envoi email automatique sur soumission (Resend / SendGrid)
- Ajout de vrais témoignages clients (remplacer les fictifs)
- Catalogue produits (PC / smartphones / accessoires) avec prix
- Google Maps intégré sur la section Contact
- SEO: sitemap, schema.org LocalBusiness

## P2 Backlog
- Blog / articles (astuces, diagnostic)
- Prise de rendez-vous en ligne
- Avis Google importés automatiquement
