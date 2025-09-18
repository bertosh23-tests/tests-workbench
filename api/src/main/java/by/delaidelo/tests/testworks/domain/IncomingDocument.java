package by.delaidelo.tests.testworks.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "incoming-documents")
@Getter
@Setter
public class IncomingDocument extends AbstractEntity {
    @Column
    private LocalDate documentDate;
    @Column
    private String documentNumber;
    @ManyToOne
    @JoinColumn(name = "contractor_id")
    private Contractor contractor;
    @ManyToOne
    @JoinColumn(name = "contract_id")
    private Contract contract;
    @ManyToOne
    @JoinColumn(name = "warehouse_id")
    private Warehouse warehouse;
    @Column(name = "is_completed", nullable = false)
    private boolean completed;
    @OneToMany(mappedBy = "incomingDocument", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Product> documents = new ArrayList<>();

    public LocalDate getDocumentDate() {
        return documentDate;
    }

    public void setDocumentDate(LocalDate documentDate) {
        this.documentDate = documentDate;
    }

    public String getDocumentNumber() {
        return documentNumber;
    }

    public void setDocumentNumber(String documentNumber) {
        this.documentNumber = documentNumber;
    }

    public Contractor getContractor() {
        return contractor;
    }

    public void setContractor(Contractor contractor) {
        this.contractor = contractor;
    }

    public Contract getContract() {
        return contract;
    }

    public void setContract(Contract contract) {
        this.contract = contract;
    }

    public Warehouse getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(Warehouse warehouse) {
        this.warehouse = warehouse;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public List<Product> getDocuments() {
        return documents;
    }

    public void setDocuments(List<Product> documents) {
        this.documents = documents;
    }
}
