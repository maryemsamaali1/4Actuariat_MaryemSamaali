import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { ProjetService } from './projet.service';

describe('ProjetService', () => {
  let service: ProjetService;
  let httpMock: HttpTestingController;

  const projet = { id: 1, sujet: 'Projet Test' };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProjetService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ProjetService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all projets', () => {
    service.getAll().subscribe(data => expect(data).toEqual([projet]));
    const req = httpMock.expectOne('/api/projet/all');
    expect(req.request.method).toBe('GET');
    req.flush([projet]);
  });

  it('should get projet by id', () => {
    service.getById(1).subscribe(data => expect(data).toEqual(projet));
    const req = httpMock.expectOne('/api/projet/get/1');
    expect(req.request.method).toBe('GET');
    req.flush(projet);
  });

  it('should add projet', () => {
    service.add(projet).subscribe(data => expect(data).toEqual(projet));
    const req = httpMock.expectOne('/api/projet/add');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(projet);
    req.flush(projet);
  });

  it('should update projet', () => {
    service.update(projet).subscribe(data => expect(data).toEqual(projet));
    const req = httpMock.expectOne('/api/projet/update');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(projet);
    req.flush(projet);
  });

  it('should delete projet', () => {
    service.delete(1).subscribe(data => expect(data).toBeNull());
    const req = httpMock.expectOne('/api/projet/delete/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
