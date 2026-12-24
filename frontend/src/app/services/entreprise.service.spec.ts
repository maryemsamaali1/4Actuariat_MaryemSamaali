import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { EntrepriseService } from './entreprise.service';

describe('EntrepriseService', () => {
  let service: EntrepriseService;
  let httpMock: HttpTestingController;

  const entreprise = {
    id: 1,
    nom: 'Entreprise Test',
    adresse: 'Tunis'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        EntrepriseService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(EntrepriseService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all entreprises', () => {
    service.getAll().subscribe(data => {
      expect(data).toEqual([entreprise]);
    });

    const req = httpMock.expectOne('/api/entreprise/all');
    expect(req.request.method).toBe('GET');
    req.flush([entreprise]);
  });

  it('should get entreprise by id', () => {
    service.getById(1).subscribe(data => {
      expect(data).toEqual(entreprise);
    });

    const req = httpMock.expectOne('/api/entreprise/get/1');
    expect(req.request.method).toBe('GET');
    req.flush(entreprise);
  });

  it('should add entreprise', () => {
    service.add(entreprise).subscribe(data => {
      expect(data).toEqual(entreprise);
    });

    const req = httpMock.expectOne('/api/entreprise/add');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(entreprise);
    req.flush(entreprise);
  });

  it('should update entreprise', () => {
    service.update(entreprise).subscribe(data => {
      expect(data).toEqual(entreprise);
    });

    const req = httpMock.expectOne('/api/entreprise/update');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(entreprise);
    req.flush(entreprise);
  });

  it('should delete entreprise', () => {
    service.delete(1).subscribe(data => {
      expect(data).toBeNull();
    });

    const req = httpMock.expectOne('/api/entreprise/delete/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
