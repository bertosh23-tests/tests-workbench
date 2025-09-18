package by.delaidelo.tests.testworks.mappers;

import by.delaidelo.tests.testworks.domain.Warehouse;
import by.delaidelo.tests.testworks.dto.SelectListItemDto;
import org.springframework.stereotype.Component;

import java.util.Objects;

@Component
public class WarehouseEntityMapper {
    public SelectListItemDto toSelectListDto(Warehouse warehouse) {
        if (Objects.isNull(warehouse)) {
            return null;
        }
        return new SelectListItemDto(warehouse.getId(), warehouse.getTitle());
    }
}
