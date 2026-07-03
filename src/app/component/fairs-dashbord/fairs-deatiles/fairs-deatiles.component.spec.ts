import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FairsDeatilesComponent } from './fairs-deatiles.component';

describe('FairsDeatilesComponent', () => {
  let component: FairsDeatilesComponent;
  let fixture: ComponentFixture<FairsDeatilesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FairsDeatilesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FairsDeatilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
