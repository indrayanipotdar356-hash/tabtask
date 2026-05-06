import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabnComponent } from './tabn.component';

describe('TabnComponent', () => {
  let component: TabnComponent;
  let fixture: ComponentFixture<TabnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TabnComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TabnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
