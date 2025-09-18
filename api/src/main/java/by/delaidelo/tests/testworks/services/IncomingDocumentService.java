package by.delaidelo.tests.testworks.services;

import by.delaidelo.tests.testworks.dao.ContractRepository;
import by.delaidelo.tests.testworks.dao.ContractorRepository;
import by.delaidelo.tests.testworks.dao.IncomingDocumentRepository;
import by.delaidelo.tests.testworks.dao.WarehouseRepositry;
import by.delaidelo.tests.testworks.dto.IncomingDocumentDto;
import by.delaidelo.tests.testworks.mappers.IncomingDocumentMapper;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

@Service
public class IncomingDocumentService {
    private final IncomingDocumentRepository repository;
    private final IncomingDocumentMapper mapper;
    private final WarehouseRepositry warehouseRepository;
    private final ContractRepository contractRepository;
    private final ContractorRepository contractorRepository;

    public IncomingDocumentService(IncomingDocumentRepository repository, IncomingDocumentMapper mapper, WarehouseRepositry warehouseRepository, ContractRepository contractRepository, ContractorRepository contractorRepository) {
        this.repository = repository;
        this.mapper = mapper;
        this.warehouseRepository = warehouseRepository;
        this.contractRepository = contractRepository;
        this.contractorRepository = contractorRepository;
    }

    @Transactional(readOnly = true)
    public Page<IncomingDocumentDto> find(Pageable pageable) {
        return repository.findAll(pageable).map(mapper::toDto);
    }

    @Transactional
    public Long create(@NotNull IncomingDocumentDto dto) {
        final var document = mapper.fromDto(dto);
        repository.save(document);
        return document.getId();
    }

    @Transactional
    public void update(@NotNull Long documentId, @NotNull IncomingDocumentDto dto) {
        final var document = repository.findById(documentId).orElseThrow();
        mapper.update(document, dto);
        repository.save(document);
    }

    @Transactional
    public void delete(@NotNull Long id) {
        repository.deleteById(id);
    }

    @Transactional
    public void changeStatus(@NotNull Long id) {

    }
}
