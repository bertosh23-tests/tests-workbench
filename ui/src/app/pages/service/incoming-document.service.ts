import {Injectable} from "@angular/core";
import {AbstractCrudService} from "../../../services/AbstractCrudService";
import {IncomingDocument} from "../../../interfaces/incoming-document";
import {HttpClient, HttpParams} from "@angular/common/http";
import {environment} from "../../../environments/environment";
import {Observable} from "rxjs";
import {PageModel} from "../../../interfaces/page-model";

@Injectable({
    providedIn: 'root'
})
export class IncomingDocumentService extends AbstractCrudService<IncomingDocument> {
    readonly _subUrl: string;

    constructor(protected override http: HttpClient) {
        super(http);
        this._subUrl = `${environment.apiBaseUrl}/incoming-documents`;
    }

    protected override entityUrl(): string {
        return this._subUrl;
    }

    public find(query = '', page?: number, size?: number): Observable<PageModel<IncomingDocument>> {
        let params = new HttpParams();
        if (query) {
            params = params.set('query', query);
        }
        if (page!==undefined) {
            params = params.append('page', page);
        }
        if (size!==undefined) {
            params = params.append('size', size);
        } else {
            params = params.append('size', 1000);
        }
        return this.http.get<PageModel<IncomingDocument>>(this._subUrl, { params });
    }
}
