package by.delaidelo.tests.testworks.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class ProductDto {
    private Long id;
    private String materialName;
    private BigDecimal quantity;
    private BigDecimal price;
    private BigDecimal amount;
}
