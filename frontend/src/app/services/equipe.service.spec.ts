import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { EquipeService } from './equipe.service';

describe('EquipeService', () => {
  let service: EquipeService;
  let httpMock: HttpTestingController;

  const equipe = { id: 1, nom: 'Equipe Test', specialite: 'Informatique' };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        EquipeService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(EquipeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all equipes', () => {
    service.getAll().subscribe(data => expect(data).toEqual([equipe]));
    const req = httpMock.expectOne('/api/equipe/all');
    expect(req.request.method).toBe('GET');
    req.flush([equipe]);
  });

  it('should get equipe by id', () => {
    service.getById(1).subscribe(data => expect(data).toEqual(equipe));
    const req = httpMock.expectOne('/api/equipe/get/1');
    expect(req.request.method).toBe('GET');
    req.flush(equipe);
  });

  it('should add equipe', () => {
    service.add(equipe).subscribe(data => expect(data).toEqual(equipe));
    const req = httpMock.expectOne('/api/equipe/add');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(equipe);
    req.flush(equipe);
  });

  it('should update equipe', () => {
    service.update(equipe).subscribe(data => expect(data).toEqual(equipe));
    const req = httpMock.expectOne('/api/equipe/update');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(equipe);
    req.flush(equipe);
  });

  it('should delete equipe', () => {
    service.delete(1).subscribe(data => expect(data).toBeNull());
    const req = httpMock.expectOne('/api/equipe/delete/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should assign equipe to entreprise', () => {
    service.assignToEntreprise(1, 2).subscribe(data => expect(data).toEqual(equipe));
    const req = httpMock.expectOne('/api/equipe/assign-entreprise/1/2');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({});
    req.flush(equipe);
  });
});
