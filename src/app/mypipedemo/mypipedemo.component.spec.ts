import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MypipedemoComponent } from './mypipedemo.component';

describe('MypipedemoComponent', () => {
  let component: MypipedemoComponent;
  let fixture: ComponentFixture<MypipedemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MypipedemoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MypipedemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
