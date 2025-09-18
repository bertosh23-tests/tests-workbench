package by.delaidelo.tests.testworks.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "incoming_product")
@Getter
@Setter
public class Product extends AbstractEntity {
    @Column(name = "material_name")
    private String materialName;
    @Column
    private BigDecimal quantity;
    @Column
    private BigDecimal price;
    @Column
    private BigDecimal amount;
    @ManyToOne
    @JoinColumn(name = "incoming_document_id", updatable = false)
    private IncomingDocument incomingDocument;
}
