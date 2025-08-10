import { Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  AccountService,
  UserRequest,
} from 'src/app/rbac/service/account/account.service';

@Component({
  selector: 'app-user-create',
  templateUrl: './user-create.component.html',
  styleUrl: './user-create.component.scss',
  standalone: false,
})
export class UserCreateComponent implements OnInit {
  firstFormGroup!: FormGroup;

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private accountService = inject(AccountService);

  famerId: any | null = null;

  ngOnInit(): void {
    this.firstFormGroup = this.fb.group(
      {
        username: ['', [Validators.required, Validators.minLength(4)]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      { validators: this.passwordsMatchValidator }
    );
  }

  onSubmit(): void {
    if (this.firstFormGroup.valid) {
      this.famerId = this.route.snapshot.paramMap.get('famerId');
      console.log('ID Fermier dans le service:', this.famerId);
      const user: UserRequest = {
        username: this.firstFormGroup.value.username,
        password: this.firstFormGroup.value.password,
      };

      this.accountService.createUser(user, this.famerId).subscribe({
        next: (res) => {
          console.log('✅ Utilisateur créé avec succès:', res);
        },
        error: (err) => {
          console.error('❌ Erreur lors de la création:', err);
        },
      });
    } else {
      console.log('⚠️ Formulaire invalide');
      this.firstFormGroup.markAllAsTouched();
    }
  }

  onCancel(): void {
    this.firstFormGroup.reset();
  }

  passwordsMatchValidator(
    group: AbstractControl
  ): { [key: string]: any } | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }
}
