import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailTester } from './email-tester';

describe('EmailTester', () => {
  let component: EmailTester;
  let fixture: ComponentFixture<EmailTester>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailTester]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailTester);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
