import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Options } from './options';

describe('Options', () => {
  let component: Options;
  let fixture: ComponentFixture<Options>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Options]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Options);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
