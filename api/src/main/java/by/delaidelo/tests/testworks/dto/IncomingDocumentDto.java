package by.delaidelo.tests.testworks.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class IncomingDocumentDto {
    private Long id;
    private LocalDate documentDate;
    private String documentNumber;
    private boolean completed = true;
    @NotNull
    @Valid
    private SelectListItemDto contractor;
    @NotNull
    @Valid
    private SelectListItemDto contract;
    @NotNull
    @Valid
    private SelectListItemDto warehouse;
    private List<ProductDto> materialItems;
}
