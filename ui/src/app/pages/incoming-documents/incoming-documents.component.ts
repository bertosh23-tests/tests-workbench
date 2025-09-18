import {Component} from "@angular/core";
import {DialogService} from "primeng/dynamicdialog";
import {IncomingDocument} from "../../../interfaces/incoming-document";
import {TableLazyLoadEvent, TableModule} from "primeng/table";
import {IncomingDocumentService} from "@/pages/service/incoming-document.service";
import {Button} from "primeng/button";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {
    IncomingDocumentEditorComponent
} from "@/components/incoming-document-editor/incoming-document-editor.component";
import {Tooltip} from "primeng/tooltip";

@Component({
    selector: 'app-incoming-documents',
    imports: [Button, ReactiveFormsModule, TableModule, FormsModule, Tooltip],
    providers: [DialogService],
    templateUrl: './incoming-documents.component.html'
})
export class IncomingDocumentsComponent {
    data!: IncomingDocument[];
    totalRows!: number;
    query = '';
    first = 0;
    pageSize = 10;

    constructor(
        private service: IncomingDocumentService,
        private dialogService: DialogService
    ) {}

    loadData(event: TableLazyLoadEvent) {
        if (event.first !== undefined) {
            this.first = event.first;
        }
        if (event.rows != null && event.rows !== 0) {
            this.pageSize = event.rows;
        }
        const pageNumber = this.first / this.pageSize;
        this.service.find(this.query, pageNumber, this.pageSize).subscribe((res) => {
            this.data = res.content;
            this.totalRows = res.page.totalElements;
            if (event.forceUpdate) event.forceUpdate();
        });
    }

    edit(id?: number) {
        this.dialogService
            .open(IncomingDocumentEditorComponent, {
                width: '50vw',
                modal: true,
                breakpoints: {
                    '960px': '75vw',
                    '640px': '90vw'
                },
                data: {
                    id
                }
            })
            .onClose.subscribe((res) => {
                if (res) {
                    this.loadData({});
                }
            });
    }

    delete(id: number) {
        this.service.delete(id).subscribe(() => {
            let event = {};
            this.loadData(event);
        });
    }

    changeStatus(id: number) {

    }
}
