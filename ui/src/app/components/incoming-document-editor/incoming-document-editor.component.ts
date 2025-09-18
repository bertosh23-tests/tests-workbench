import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContractService } from '@/pages/service/contract.service';
import { ContractorService } from '@/pages/service/contractor.service';
import { IncomingDocumentService } from '@/pages/service/incoming-document.service';
import { IncomingDocument } from '../../../interfaces/incoming-document';
import { Button } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { FloatLabel } from 'primeng/floatlabel';
import { InputText } from 'primeng/inputtext';
import { AutoComplete, AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { SelectListItemDto } from '../../../interfaces/select-list-item-dto';
import { CommonModule } from '@angular/common';
import { WarehouseService } from '@/pages/service/warehouse.service';

@Component({
    selector: 'app-incoming-document-editor',
    imports: [CommonModule, ReactiveFormsModule, Button, DatePicker, FloatLabel, InputText, AutoComplete],
    templateUrl: './incoming-document-editor.component.html'
})
export class IncomingDocumentEditorComponent implements OnInit {
    formGroup: FormGroup;
    documentId!: number;
    contractors!: SelectListItemDto[];
    contracts!: SelectListItemDto[];
    warehouses!: SelectListItemDto[];

    constructor(
        private config: DynamicDialogConfig,
        private ref: DynamicDialogRef,
        private fb: FormBuilder,
        private service: IncomingDocumentService,
        private contractService: ContractService,
        private contractorService: ContractorService,
        private warehouseService: WarehouseService
    ) {
        this.formGroup = fb.group({
            documentDate: [undefined, Validators.required],
            documentNumber: [undefined, Validators.required],
            contractor: [undefined, Validators.required],
            contract: [undefined, Validators.required],
            warehouse: [undefined, Validators.required],
            materialItems: this.fb.array([])
        });
    }

    ngOnInit() {
        this.documentId = this.config.data.documentId;
        if (this.documentId) {
            this.service.findById(this.documentId).subscribe((data) => {
                this.formGroup.patchValue(data);
            });
        }
    }

    completeContractors(event: AutoCompleteCompleteEvent) {
        this.contractorService.findSimple(event.query).subscribe((res) => {
            this.contractors = res;
        });
    }

    completeContracts(event: AutoCompleteCompleteEvent) {
        this.contractService.findSimple(event.query, this.formGroup.get('contractor')?.value['id']).subscribe((res) => {
            this.contracts = res;
        });
    }

    completeWarehouses(event: AutoCompleteCompleteEvent) {
        this.warehouseService.findSimple(event.query).subscribe((res) => {
            this.warehouses = res;
        });
    }

    clearSelectionWarehouse() {
        this.formGroup.controls['warehouse'].setValue(undefined);
    }

    clearSelectionContractor() {
        this.formGroup.controls['contractor'].setValue(undefined);
    }

    clearSelectionContract() {
        this.formGroup.controls['contract'].setValue(undefined);
    }

    close() {
        this.ref.close();
    }

    get materialItems(): FormArray {
        return this.formGroup.get('materialItems') as FormArray;
    }

    createItem(): FormGroup {
        return this.fb.group({
            materialName: [null, Validators.required],
            quantity: [1, [Validators.required, Validators.min(1)]],
            price: [0, [Validators.required, Validators.min(0)]],
            amount: [{ value: 0, disabled: true }, Validators.required]
        });
    }

    addItem() {
        this.materialItems.push(this.createItem());
    }

    removeItem(index: number) {
        this.materialItems.removeAt(index);
    }

    calculateSum(index: number) {
        const item = this.materialItems.at(index);
        const quantity = item.get('quantity')?.value;
        const price = item.get('price')?.value;
        const sum = quantity * price;
        item.get('amount')?.setValue(sum);
    }

    save() {
        const doc = this.formGroup.value as IncomingDocument;
        if (this.documentId) {
            this.service.update(this.documentId, doc).subscribe(() => {
                this.ref.close(true);
            });
        } else {
            this.service.create(doc).subscribe(() => {
                this.ref.close(false);
            });
        }
    }

    onFileUpload($event: any) {
        const input = $event.target as HTMLInputElement;
        if (!input.files?.length) return;
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = () => {
            const text = reader.result as string;
            this.parseCsvAndFillItems(text);
        };
        reader.readAsText(file);
    }

    selectFile() {
        const fileInput = document.getElementById('csvFileInput') as HTMLInputElement;
        fileInput?.click();
    }

    parseCsvAndFillItems(content: string) {
        const lines = content.split('\n').filter((line) => line.trim() !== '');
        lines.slice(1).map((line) => {
            const data = line.split(',').map((value) => value.trim());
            const formItem = this.fb.group({
                materialName: [data[0], Validators.required],
                quantity: [data[1], [Validators.required, Validators.min(1)]],
                price: [data[2], [Validators.required, Validators.min(0)]],
                amount: [{ value: 0, disabled: true }, Validators.required]
            });
            this.materialItems.push(formItem);
            this.calculateSum(this.materialItems.length - 1);
        });
    }

    invalidForm() {
        return this.formGroup.valid && this.materialItems.length > 0;
    }
}
