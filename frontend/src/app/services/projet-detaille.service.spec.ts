import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { ProjetDetailleService } from './projet-detaille.service';

describe('ProjetDetailleService', () => {
  let service: ProjetDetailleService;
  let httpMock: HttpTestingController;

  const projetDetaille = {
    id: 1,
    description: 'Description test',
    technologie: 'Java',
    coutProvisoire: 1000,
    dateDebut: '2026-01-01'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProjetDetailleService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ProjetDetailleService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all projets detailles', () => {
    service.getAll().subscribe(data => expect(data).toEqual([projetDetaille]));
    const req = httpMock.expectOne('/api/projet-detaille/all');
    expect(req.request.method).toBe('GET');
    req.flush([projetDetaille]);
  });

  it('should get projet detaille by id', () => {
    service.getById(1).subscribe(data => expect(data).toEqual(projetDetaille));
    const req = httpMock.expectOne('/api/projet-detaille/get/1');
    expect(req.request.method).toBe('GET');
    req.flush(projetDetaille);
  });

  it('should add projet detaille', () => {
    service.add(projetDetaille).subscribe(data => expect(data).toEqual(projetDetaille));
    const req = httpMock.expectOne('/api/projet-detaille/add');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(projetDetaille);
    req.flush(projetDetaille);
  });

  it('should update projet detaille', () => {
    service.update(projetDetaille).subscribe(data => expect(data).toEqual(projetDetaille));
    const req = httpMock.expectOne('/api/projet-detaille/update');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(projetDetaille);
    req.flush(projetDetaille);
  });

  it('should delete projet detaille', () => {
    service.delete(1).subscribe(data => expect(data).toBeNull());
    const req = httpMock.expectOne('/api/projet-detaille/delete/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should assign projet detaille to projet', () => {
    service.assignToProjet(1, 2).subscribe(data => expect(data).toEqual(projetDetaille));
    const req = httpMock.expectOne('/api/projet-detaille/assign-projet/1/2');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({});
    req.flush(projetDetaille);
  });
});
