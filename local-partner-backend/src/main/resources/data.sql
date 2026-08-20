-- ═══════════════════════════════════════════════════════
-- SEED DATA PostgreSQL — Données réelles initiale
-- ═══════════════════════════════════════════════════════

-- ── 1 Entreprise partenaire ──────────────────────────
INSERT INTO entreprise (id, nom_entreprise, email, telephone, adresse, ville, secteur_activite, site_web, description, certifie, date_inscription)
VALUES (1, 'Djerba Invest & Tourisme SARL', 'contact@djerba-invest.tn', '+216 75 000 000', 'Zone Touristique de Midoun', 'Djerba', 'Tourisme & Hôtellerie', 'https://www.djerba-invest.tn', 'Société tunisienne spécialisée dans le développement de projets touristiques haut de gamme sur l''île de Djerba.', false, '2024-03-01T00:00:00')
ON CONFLICT (id) DO NOTHING;

-- ── 5 Annonces fictives ──────────────────────────────
INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, vues, entreprise_id, montant_recherche, roi_estime, duree_projet)
VALUES (1, 'Projet hôtelier 5 étoiles - Djerba', 'Recherche investisseur pour la construction et exploitation d''un hôtel 5 étoiles sur la côte de Djerba. Terrain acquis, permis de construire en cours.', 'INVESTISSEMENT', 'PUBLIEE', 'Tourisme & Hôtellerie', 'Médenine (Djerba)', 'contact@djerba-invest.tn', '2024-05-10T10:00:00', 342, 1, 5000000, 18.0, 36)
ON CONFLICT (id) DO NOTHING;

INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, vues, entreprise_id, type_collaboration, profil_recherche)
VALUES (2, 'Coopérative d''huile d''olive bio - Sfax', 'Collaboration recherchée pour développer l''export de notre huile d''olive biologique certifiée vers les marchés européens.', 'COLLABORATION', 'PUBLIEE', 'Agriculture & Agroalimentaire', 'Sfax', 'sfax.olive@gmail.com', '2024-05-22T14:30:00', 187, 1, 'Distribution & Export', 'Distributeur européen avec expérience en produits bio')
ON CONFLICT (id) DO NOTHING;

INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, vues, entreprise_id, montant_recherche, roi_estime, duree_projet)
VALUES (3, 'Startup FinTech - Solution de paiement mobile', 'Recherche investisseur seed pour finaliser le développement de notre application de paiement mobile destinée aux marchés MENA.', 'INVESTISSEMENT', 'EN_ATTENTE', 'Technologies & Innovation', 'Tunis (Lac 2)', 'ceo@fintech-tn.com', '2024-06-01T09:00:00', 0, 1, 800000, 35.0, 18)
ON CONFLICT (id) DO NOTHING;

INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, date_modification, vues, entreprise_id, motif_rejet, type_projet_touristique, capacite_accueil)
VALUES (4, 'Circuit écotouristique - Parc national de Chambi', 'Création d''un circuit d''écotourisme dans la région de Kasserine avec hébergements en tentes de luxe et guides locaux certifiés.', 'TOURISME', 'REJETEE', 'Tourisme & Écologie', 'Kasserine', 'ecotour.kasserine@outlook.com', '2024-04-15T11:00:00', '2024-04-28T16:00:00', 56, 1, 'Dossier incomplet : les certificats environnementaux requis sont manquants. Veuillez les ajouter et re-soumettre.', 'Écotourisme & Aventure', 30)
ON CONFLICT (id) DO NOTHING;

INSERT INTO annonce (id, titre, description, type, statut, secteur, region, contact, date_creation, vues, entreprise_id, type_collaboration, profil_recherche)
VALUES (5, 'Usine de textile - Zone industrielle El Fejja', 'Projet de construction d''une unité de production textile pour sous-traitance avec des marques européennes.', 'COLLABORATION', 'BROUILLON', 'Industrie & Textile', 'Manouba', 'textile.fejja@industrie.tn', '2024-06-10T08:00:00', 0, 1, 'Sous-traitance industrielle', 'Marque européenne cherchant unité de production en Tunisie')
ON CONFLICT (id) DO NOTHING;

-- ── 10 Leads fictifs ─────────────────────────────────
INSERT INTO lead (id, investisseur_nom, investisseur_email, investisseur_pays, statut, annonce_id, date_contact, message)
VALUES
(1,  'Alessandro Rossi',    'a.rossi@italinvest.it',       'Italie',               'EN_NEGOCIATION', 1, '2024-05-20T10:00:00', 'Très intéressé par votre projet. Pouvez-vous me fournir le business plan complet ?'),
(2,  'Sophie Müller',       'sophie.muller@germancap.de',  'Allemagne',            'CONTACTE',       1, '2024-05-25T14:00:00', 'Nous cherchons à diversifier notre portefeuille en Afrique du Nord.'),
(3,  'Jean-Pierre Dubois',  'jp.dubois@frenchfood.fr',     'France',               'NOUVEAU',        2, '2024-06-01T09:00:00', 'Nous distribuons des produits bio dans 500 grandes surfaces en France. Intéressé.'),
(4,  'María García',        'm.garcia@bioespana.es',       'Espagne',              'CONTACTE',       2, '2024-06-03T11:00:00', NULL),
(5,  'Ahmed Al-Rashidi',    'a.rashidi@gulf-ventures.ae',  'Émirats Arabes Unis',  'NOUVEAU',        1, '2024-06-05T16:00:00', 'Portfolio de 12 hôtels dans le Golfe. Prêt à discuter.'),
(6,  'Chen Wei',            'chen.wei@sinopartners.cn',    'Chine',                'NOUVEAU',        1, '2024-06-08T08:00:00', NULL),
(7,  'Fatima Al-Hassan',    'fatima@qatar-invest.qa',      'Qatar',                'EN_NEGOCIATION', 2, '2024-06-10T10:00:00', 'Nous importons pour les marchés du Golfe. Très intéressée par un partenariat exclusif.'),
(8,  'Robert Thompson',     'r.thompson@ukgrowth.co.uk',   'Royaume-Uni',          'NOUVEAU',        2, '2024-06-12T13:00:00', NULL),
(9,  'Luca Bianchi',        'luca.b@ventureroma.it',       'Italie',               'CONTACTE',       1, '2024-06-14T15:00:00', NULL),
(10, 'Anna Kowalski',       'a.kowalski@polishcap.pl',     'Pologne',              'NOUVEAU',        1, '2024-06-15T11:00:00', 'Fonds spécialisé tourisme Méditerranée. Dossier complet svp.')
ON CONFLICT (id) DO NOTHING;

-- ── Vues journalières (30 derniers jours) ────────────
INSERT INTO vue_journaliere (id, date_vue, nombre_vues, annonce_id) VALUES
(1, CURRENT_DATE - 29, 12, 1), (2, CURRENT_DATE - 29, 8, 2),
(3, CURRENT_DATE - 28, 18, 1), (4, CURRENT_DATE - 28, 5, 2),
(5, CURRENT_DATE - 27, 22, 1), (6, CURRENT_DATE - 27, 11, 2),
(7, CURRENT_DATE - 26, 15, 1), (8, CURRENT_DATE - 26, 9, 2),
(9, CURRENT_DATE - 25, 28, 1), (10, CURRENT_DATE - 25, 14, 2),
(11, CURRENT_DATE - 24, 19, 1), (12, CURRENT_DATE - 24, 7, 2),
(13, CURRENT_DATE - 23, 31, 1), (14, CURRENT_DATE - 23, 16, 2),
(15, CURRENT_DATE - 22, 25, 1), (16, CURRENT_DATE - 22, 12, 2),
(17, CURRENT_DATE - 21, 20, 1), (18, CURRENT_DATE - 21, 10, 2),
(19, CURRENT_DATE - 20, 35, 1), (20, CURRENT_DATE - 20, 18, 2),
(21, CURRENT_DATE - 19, 27, 1), (22, CURRENT_DATE - 19, 13, 2),
(23, CURRENT_DATE - 18, 22, 1), (24, CURRENT_DATE - 18, 11, 2),
(25, CURRENT_DATE - 17, 30, 1), (26, CURRENT_DATE - 17, 15, 2),
(27, CURRENT_DATE - 16, 18, 1), (28, CURRENT_DATE - 16, 9, 2),
(29, CURRENT_DATE - 15, 25, 1), (30, CURRENT_DATE - 15, 12, 2),
(31, CURRENT_DATE - 14, 33, 1), (32, CURRENT_DATE - 14, 17, 2),
(33, CURRENT_DATE - 13, 21, 1), (34, CURRENT_DATE - 13, 10, 2),
(35, CURRENT_DATE - 12, 28, 1), (36, CURRENT_DATE - 12, 14, 2),
(37, CURRENT_DATE - 11, 38, 1), (38, CURRENT_DATE - 11, 20, 2),
(39, CURRENT_DATE - 10, 24, 1), (40, CURRENT_DATE - 10, 11, 2),
(41, CURRENT_DATE - 9,  30, 1), (42, CURRENT_DATE - 9,  15, 2),
(43, CURRENT_DATE - 8,  26, 1), (44, CURRENT_DATE - 8,  13, 2),
(45, CURRENT_DATE - 7,  35, 1), (46, CURRENT_DATE - 7,  18, 2),
(47, CURRENT_DATE - 6,  29, 1), (48, CURRENT_DATE - 6,  14, 2),
(49, CURRENT_DATE - 5,  32, 1), (50, CURRENT_DATE - 5,  16, 2),
(51, CURRENT_DATE - 4,  40, 1), (52, CURRENT_DATE - 4,  22, 2),
(53, CURRENT_DATE - 3,  36, 1), (54, CURRENT_DATE - 3,  19, 2),
(55, CURRENT_DATE - 2,  28, 1), (56, CURRENT_DATE - 2,  15, 2),
(57, CURRENT_DATE - 1,  42, 1), (58, CURRENT_DATE - 1,  21, 2),
(59, CURRENT_DATE,      15, 1), (60, CURRENT_DATE,      8,  2)
ON CONFLICT (id) DO NOTHING;

-- Reset sequences PostgreSQL
SELECT setval('entreprise_id_seq', (SELECT COALESCE(MAX(id), 1) FROM entreprise));
SELECT setval('annonce_id_seq', (SELECT COALESCE(MAX(id), 1) FROM annonce));
SELECT setval('lead_id_seq', (SELECT COALESCE(MAX(id), 1) FROM lead));
SELECT setval('vue_journaliere_id_seq', (SELECT COALESCE(MAX(id), 1) FROM vue_journaliere));
