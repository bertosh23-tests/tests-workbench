package by.delaidelo.tests.testworks.mvc.controllers;

import by.delaidelo.tests.testworks.dto.IncomingDocumentDto;
import by.delaidelo.tests.testworks.services.IncomingDocumentService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/incoming-documents")
@CrossOrigin("*")
public class IncomingDocumentsController {
    private final IncomingDocumentService service;

    public IncomingDocumentsController(IncomingDocumentService incomingDocumentService) {
        this.service = incomingDocumentService;
    }

    @GetMapping
    public Page<IncomingDocumentDto> find(@RequestParam(defaultValue = "") String query, Pageable pageable) {
        return service.find(pageable);
    }

    @PostMapping
    public ResponseEntity<Long> create(@RequestBody @Valid IncomingDocumentDto dto) {
        final var id = service.create(dto);
        return ResponseEntity.ok(id);
    }

    @PutMapping("/{id:\\d+}")
    public void update(@PathVariable Long id, @RequestBody IncomingDocumentDto dto) {
        service.update(id, dto);
    }

    @DeleteMapping("/{id:\\d+}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }


    @PostMapping("/{id:\\d+}/changeStatus")
    public void switchState(@PathVariable("id") Long id) {
        service.changeStatus(id);
    }
}
