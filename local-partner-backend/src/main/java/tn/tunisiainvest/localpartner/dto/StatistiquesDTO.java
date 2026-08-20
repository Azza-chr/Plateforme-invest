package tn.tunisiainvest.localpartner.dto;

import java.util.List;

public class StatistiquesDTO {
    private List<VueParJourDTO> vues30Jours;
    private long totalVues;
    private long totalLeads;
    private double tauxConversion;
    private List<LeadsParAnnonceDTO> leadsParAnnonce;

    public StatistiquesDTO() {}

    public List<VueParJourDTO> getVues30Jours() { return vues30Jours; }
    public void setVues30Jours(List<VueParJourDTO> v) { this.vues30Jours = v; }
    public long getTotalVues() { return totalVues; }
    public void setTotalVues(long v) { this.totalVues = v; }
    public long getTotalLeads() { return totalLeads; }
    public void setTotalLeads(long v) { this.totalLeads = v; }
    public double getTauxConversion() { return tauxConversion; }
    public void setTauxConversion(double v) { this.tauxConversion = v; }
    public List<LeadsParAnnonceDTO> getLeadsParAnnonce() { return leadsParAnnonce; }
    public void setLeadsParAnnonce(List<LeadsParAnnonceDTO> v) { this.leadsParAnnonce = v; }
    
    private List<LeadsParTypeDTO> leadsParType;
    public List<LeadsParTypeDTO> getLeadsParType() { return leadsParType; }
    public void setLeadsParType(List<LeadsParTypeDTO> v) { this.leadsParType = v; }

    public static class LeadsParTypeDTO {
        private String typeAnnonce;
        private long nombreLeads;
        public LeadsParTypeDTO() {}
        public LeadsParTypeDTO(String typeAnnonce, long nombreLeads) {
            this.typeAnnonce = typeAnnonce;
            this.nombreLeads = nombreLeads;
        }
        public String getTypeAnnonce() { return typeAnnonce; }
        public void setTypeAnnonce(String typeAnnonce) { this.typeAnnonce = typeAnnonce; }
        public long getNombreLeads() { return nombreLeads; }
        public void setNombreLeads(long nombreLeads) { this.nombreLeads = nombreLeads; }
    }

    public static class VueParJourDTO {
        private String date;
        private long vues;
        public VueParJourDTO() {}
        public VueParJourDTO(String date, long vues) { this.date = date; this.vues = vues; }
        public String getDate() { return date; }
        public void setDate(String v) { this.date = v; }
        public long getVues() { return vues; }
        public void setVues(long v) { this.vues = v; }
    }

    public static class LeadsParAnnonceDTO {
        private Long annonceId;
        private String annonceTitre;
        private long nombreLeads;
        public LeadsParAnnonceDTO() {}
        public LeadsParAnnonceDTO(Long annonceId, String annonceTitre, long nombreLeads) {
            this.annonceId = annonceId; this.annonceTitre = annonceTitre; this.nombreLeads = nombreLeads;
        }
        public Long getAnnonceId() { return annonceId; }
        public void setAnnonceId(Long v) { this.annonceId = v; }
        public String getAnnonceTitre() { return annonceTitre; }
        public void setAnnonceTitre(String v) { this.annonceTitre = v; }
        public long getNombreLeads() { return nombreLeads; }
        public void setNombreLeads(long v) { this.nombreLeads = v; }
    }
}
