package by.delaidelo.tests.testworks.mappers;

import by.delaidelo.tests.testworks.domain.IncomingDocument;
import by.delaidelo.tests.testworks.dto.IncomingDocumentDto;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper
public interface IncomingDocumentMapper extends MappableEntity<IncomingDocument, IncomingDocumentDto> {
}
