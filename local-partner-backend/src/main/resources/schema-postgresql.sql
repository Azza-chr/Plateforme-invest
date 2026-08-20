-- ═══════════════════════════════════════════════════════
-- SCHEMA PostgreSQL — LOCAL_PARTNER (Tunisia Invest)
-- Utiliser ce script pour créer la base manuellement
-- ═══════════════════════════════════════════════════════

-- Créer la base et l'utilisateur (à exécuter en tant que superuser postgres)
-- CREATE USER localpartner WITH PASSWORD 'localpartner123';
-- CREATE DATABASE localpartnerdb OWNER localpartner;
-- GRANT ALL PRIVILEGES ON DATABASE localpartnerdb TO localpartner;

-- ── Table ENTREPRISE ─────────────────────────────────
CREATE TABLE IF NOT EXISTS entreprise (
    id                BIGSERIAL PRIMARY KEY,
    nom_entreprise    VARCHAR(255) NOT NULL,
    email             VARCHAR(255) NOT NULL,
    telephone         VARCHAR(50),
    adresse           VARCHAR(255),
    ville             VARCHAR(100),
    secteur_activite  VARCHAR(255),
    site_web          VARCHAR(255),
    description       TEXT,
    certifie          BOOLEAN DEFAULT FALSE,
    date_inscription  TIMESTAMP
);

-- ── Table ANNONCE ────────────────────────────────────
CREATE TABLE IF NOT EXISTS annonce (
    id                      BIGSERIAL PRIMARY KEY,
    titre                   VARCHAR(255) NOT NULL,
    description             TEXT,
    type                    VARCHAR(20) NOT NULL CHECK (type IN ('INVESTISSEMENT','COLLABORATION','TOURISME')),
    statut                  VARCHAR(20) NOT NULL DEFAULT 'BROUILLON' CHECK (statut IN ('BROUILLON','EN_ATTENTE','PUBLIEE','REJETEE','ARCHIVEE')),
    secteur                 VARCHAR(255),
    region                  VARCHAR(255),
    contact                 VARCHAR(255),
    date_creation           TIMESTAMP,
    date_modification       TIMESTAMP,
    motif_rejet             VARCHAR(500),
    vues                    INTEGER DEFAULT 0,
    entreprise_id           BIGINT REFERENCES entreprise(id),
    -- Champs Investissement
    montant_recherche       DECIMAL(15,2),
    roi_estime              DOUBLE PRECISION,
    duree_projet            INTEGER,
    -- Champs Collaboration
    type_collaboration      VARCHAR(255),
    profil_recherche        TEXT,
    -- Champs Tourisme
    type_projet_touristique VARCHAR(255),
    capacite_accueil        INTEGER
);

-- ── Table LEAD ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS lead (
    id                  BIGSERIAL PRIMARY KEY,
    investisseur_nom    VARCHAR(255) NOT NULL,
    investisseur_email  VARCHAR(255),
    investisseur_pays   VARCHAR(100),
    statut              VARCHAR(20) NOT NULL DEFAULT 'NOUVEAU' CHECK (statut IN ('NOUVEAU','CONTACTE','EN_NEGOCIATION')),
    annonce_id          BIGINT NOT NULL REFERENCES annonce(id),
    date_contact        TIMESTAMP,
    message             TEXT
);

-- ── Table VUE_JOURNALIERE ────────────────────────────
CREATE TABLE IF NOT EXISTS vue_journaliere (
    id           BIGSERIAL PRIMARY KEY,
    date_vue     DATE NOT NULL,
    nombre_vues  INTEGER NOT NULL,
    annonce_id   BIGINT NOT NULL REFERENCES annonce(id)
);

-- ── Index pour les performances ──────────────────────
CREATE INDEX IF NOT EXISTS idx_annonce_statut ON annonce(statut);
CREATE INDEX IF NOT EXISTS idx_annonce_entreprise ON annonce(entreprise_id);
CREATE INDEX IF NOT EXISTS idx_lead_annonce ON lead(annonce_id);
CREATE INDEX IF NOT EXISTS idx_lead_statut ON lead(statut);
CREATE INDEX IF NOT EXISTS idx_vue_date ON vue_journaliere(date_vue);
CREATE INDEX IF NOT EXISTS idx_vue_annonce ON vue_journaliere(annonce_id);
