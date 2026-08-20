package tn.tunisiainvest.localpartner.dto;

/**
 * DTO pour les 4 cartes statistiques du dashboard principal.
 */
public class DashboardStatsDTO {
    private long annoncesActives;
    private long annoncesEnAttente;
    private long leadsDuMois;
    private long vuesTotales;

    public DashboardStatsDTO() {}
    public DashboardStatsDTO(long annoncesActives, long annoncesEnAttente, long leadsDuMois, long vuesTotales) {
        this.annoncesActives = annoncesActives;
        this.annoncesEnAttente = annoncesEnAttente;
        this.leadsDuMois = leadsDuMois;
        this.vuesTotales = vuesTotales;
    }

    public long getAnnoncesActives() { return annoncesActives; }
    public void setAnnoncesActives(long v) { this.annoncesActives = v; }
    public long getAnnoncesEnAttente() { return annoncesEnAttente; }
    public void setAnnoncesEnAttente(long v) { this.annoncesEnAttente = v; }
    public long getLeadsDuMois() { return leadsDuMois; }
    public void setLeadsDuMois(long v) { this.leadsDuMois = v; }
    public long getVuesTotales() { return vuesTotales; }
    public void setVuesTotales(long v) { this.vuesTotales = v; }
}
