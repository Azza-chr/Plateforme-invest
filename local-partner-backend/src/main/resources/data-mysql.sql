-- ═══════════════════════════════════════════════════════
-- SEED DATA MySQL — Données initiales (compatible MySQL)
-- ═══════════════════════════════════════════════════════

-- ── 1 Entreprise partenaire ──────────────────────────
INSERT INTO entreprise (id, nom_entreprise, email, telephone, adresse, ville, secteur_activite, site_web, description, certifie, date_inscription)
VALUES (1, 'Djerba Invest & Tourisme SARL', 'contact@djerba-invest.tn', '+216 75 000 000', 'Zone Touristique de Midoun', 'Djerba', 'Tourisme & Hôtellerie', 'https://www.djerba-invest.tn', 'Société tunisienne spécialisée dans le développement de projets touristiques haut de gamme sur l''île de Djerba.', false, '2024-03-01T00:00:00');

-- ── 5 Annonces fictives ──────────────────────────────
INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, vues, entreprise_id, montant_recherche, roi_estime, duree_projet, booste_jusqua)
VALUES (1, 'Projet hôtelier 5 étoiles - Djerba', 'Recherche investisseur pour la construction et exploitation d''un hôtel 5 étoiles sur la côte de Djerba. Terrain acquis, permis de construire en cours.', 'INVESTISSEMENT', 'PUBLIEE', 'Tourisme & Hôtellerie', 'Médenine (Djerba)', 'contact@djerba-invest.tn', '2024-05-10T10:00:00', 342, 1, 5000000, 18.0, 36, DATE_ADD(NOW(), INTERVAL 14 DAY));

INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, vues, entreprise_id, type_collaboration, profil_recherche, booste_jusqua)
VALUES (2, 'Coopérative d''huile d''olive bio - Sfax', 'Collaboration recherchée pour développer l''export de notre huile d''olive biologique certifiée vers les marchés européens.', 'COLLABORATION', 'BROUILLON', 'Agriculture & Agroalimentaire', 'Sfax', 'sfax.olive@gmail.com', '2024-05-22T14:30:00', 187, 1, 'Distribution & Export', 'Distributeur européen avec expérience en produits bio', DATE_ADD(NOW(), INTERVAL 7 DAY));

INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, vues, entreprise_id, montant_recherche, roi_estime, duree_projet)
VALUES (3, 'Startup FinTech - Solution de paiement mobile', 'Recherche investisseur seed pour finaliser le développement de notre application de paiement mobile destinée aux marchés MENA.', 'INVESTISSEMENT', 'EN_ATTENTE', 'Technologies & Innovation', 'Tunis (Lac 2)', 'ceo@fintech-tn.com', '2024-06-01T09:00:00', 0, 1, 800000, 35.0, 18);

INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, date_modification, vues, entreprise_id, motif_rejet, type_projet_touristique, capacite_accueil)
VALUES (4, 'Circuit écotouristique - Parc national de Chambi', 'Création d''un circuit d''écotourisme dans la région de Kasserine avec hébergements en tentes de luxe et guides locaux certifiés.', 'TOURISME', 'REJETEE', 'Tourisme & Écologie', 'Kasserine', 'ecotour.kasserine@outlook.com', '2024-04-15T11:00:00', '2024-04-28T16:00:00', 56, 1, 'Dossier incomplet : les certificats environnementaux requis sont manquants. Veuillez les ajouter et re-soumettre.', 'Écotourisme & Aventure', 30);

INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, vues, entreprise_id, type_collaboration, profil_recherche)
VALUES (5, 'Usine de textile - Zone industrielle El Fejja', 'Projet de construction d''une unité de production textile pour sous-traitance avec des marques européennes.', 'COLLABORATION', 'BROUILLON', 'Industrie & Textile', 'Manouba', 'textile.fejja@industrie.tn', '2024-06-10T08:00:00', 0, 1, 'Sous-traitance industrielle', 'Marque européenne cherchant unité de production en Tunisie');

-- ── 10 Leads fictifs ─────────────────────────────────
INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (1, 'Alessandro Rossi', 'a.rossi@italinvest.it', 'Italie', 'EN_NEGOCIATION', 1, '2024-05-20T10:00:00', 'Très intéressé par votre projet. Pouvez-vous me fournir le business plan complet ?');

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (2, 'Sophie Müller', 'sophie.muller@germancap.de', 'Allemagne', 'CONTACTE', 1, '2024-05-25T14:00:00', 'Nous cherchons à diversifier notre portefeuille en Afrique du Nord.');

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (3, 'Jean-Pierre Dubois', 'jp.dubois@frenchfood.fr', 'France', 'NOUVEAU', 2, '2024-06-01T09:00:00', 'Nous distribuons des produits bio dans 500 grandes surfaces en France. Intéressé.');

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (4, 'María García', 'm.garcia@bioespana.es', 'Espagne', 'CONTACTE', 2, '2024-06-03T11:00:00', NULL);

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (5, 'Ahmed Al-Rashidi', 'a.rashidi@gulf-ventures.ae', 'Émirats Arabes Unis', 'NOUVEAU', 1, '2024-06-05T16:00:00', 'Portfolio de 12 hôtels dans le Golfe. Prêt à discuter.');

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (6, 'Chen Wei', 'chen.wei@sinopartners.cn', 'Chine', 'NOUVEAU', 1, '2024-06-08T08:00:00', NULL);

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (7, 'Fatima Al-Hassan', 'fatima@qatar-invest.qa', 'Qatar', 'EN_NEGOCIATION', 2, '2024-06-10T10:00:00', 'Nous importons pour les marchés du Golfe. Très intéressée par un partenariat exclusif.');

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (8, 'Robert Thompson', 'r.thompson@ukgrowth.co.uk', 'Royaume-Uni', 'NOUVEAU', 2, '2024-06-12T13:00:00', NULL);

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (9, 'Luca Bianchi', 'luca.b@ventureroma.it', 'Italie', 'CONTACTE', 1, '2024-06-14T15:00:00', NULL);

INSERT INTO `lead` (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES (10, 'Anna Kowalski', 'a.kowalski@polishcap.pl', 'Pologne', 'NOUVEAU', 1, '2024-06-15T11:00:00', 'Fonds spécialisé tourisme Méditerranée. Dossier complet svp.');

-- ── Vues journalières (30 derniers jours) ────────────
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (1,  DATE_SUB(CURRENT_DATE, INTERVAL 29 DAY), 12, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (2,  DATE_SUB(CURRENT_DATE, INTERVAL 29 DAY), 8,  2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (3,  DATE_SUB(CURRENT_DATE, INTERVAL 28 DAY), 18, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (4,  DATE_SUB(CURRENT_DATE, INTERVAL 28 DAY), 5,  2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (5,  DATE_SUB(CURRENT_DATE, INTERVAL 27 DAY), 22, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (6,  DATE_SUB(CURRENT_DATE, INTERVAL 27 DAY), 11, 2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (7,  DATE_SUB(CURRENT_DATE, INTERVAL 26 DAY), 15, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (8,  DATE_SUB(CURRENT_DATE, INTERVAL 26 DAY), 9,  2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (9,  DATE_SUB(CURRENT_DATE, INTERVAL 25 DAY), 28, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (10, DATE_SUB(CURRENT_DATE, INTERVAL 25 DAY), 14, 2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (11, DATE_SUB(CURRENT_DATE, INTERVAL 20 DAY), 35, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (12, DATE_SUB(CURRENT_DATE, INTERVAL 20 DAY), 18, 2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (13, DATE_SUB(CURRENT_DATE, INTERVAL 15 DAY), 33, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (14, DATE_SUB(CURRENT_DATE, INTERVAL 15 DAY), 17, 2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (15, DATE_SUB(CURRENT_DATE, INTERVAL 10 DAY), 38, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (16, DATE_SUB(CURRENT_DATE, INTERVAL 10 DAY), 20, 2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (17, DATE_SUB(CURRENT_DATE, INTERVAL 5 DAY),  32, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (18, DATE_SUB(CURRENT_DATE, INTERVAL 5 DAY),  16, 2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (19, DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY),  42, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (20, DATE_SUB(CURRENT_DATE, INTERVAL 1 DAY),  21, 2);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (21, CURRENT_DATE, 15, 1);
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES (22, CURRENT_DATE, 8,  2);
