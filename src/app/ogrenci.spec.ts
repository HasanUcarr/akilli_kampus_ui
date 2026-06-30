import { TestBed } from '@angular/core/testing';

import { Ogrenci } from './ogrenci';

describe('Ogrenci', () => {
  let service: Ogrenci;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Ogrenci);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
