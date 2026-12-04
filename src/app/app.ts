import { Component, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button'; 
import { Workshop } from './models/workshop';
import { Table, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';
import { ToastModule } from 'primeng/toast'; 
import { MessageService } from 'primeng/api';
import { Search } from '@primeicons/angular/search';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
  providers: [MessageService],
  imports: [
    ButtonModule,
    TableModule,
    TagModule,
    ReactiveFormsModule,
    DialogModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    InputNumberModule,
    CheckboxModule,
    ToastModule,
    Search,
    IconFieldModule,
    InputIconModule
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('workshop-management');

  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);

  workshopForm = this.fb.group({
    name: ['', [
      Validators.required,
      Validators.minLength(2)
    ]],
    category: ['', Validators.required],
    date: [null as Date | null, Validators.required],
    maxParticipants: [1, [
      Validators.required,
      Validators.min(1)
    ]],
    isActive: [true]
  });

  categories = [
    { label: 'אומנות', value: 'art' },
    { label: 'בישול', value: 'cooking' },
    { label: 'כישורי חיים', value: 'skills' }
  ];

  dialogVisible = false;
  isEditMode = false;
  editingId?: number;
  workshops: Workshop[] = [ 
  { 
    id: 1, 
    name: 'צילום למתחילות', 
    category: 'art', 
    date: '2027-01-15', 
    maxParticipants: 20, 
    isActive: true 
  }, 
  { 
    id: 2, 
    name: 'אפייה ביתית', 
    category: 'cooking', 
    date: '2027-02-02', 
    maxParticipants: 15, 
    isActive: true 
  }, 
  { 
    id: 3, 
    name: 'ארגון זמן', 
    category: 'skills', 
    date: '2027-02-18', 
    maxParticipants: 25, 
    isActive: false 
  },
  {
    id: 4, 
    name: 'התעמלות', 
    category: 'art', 
    date: '2027-02-28', 
    maxParticipants: 15, 
    isActive: false
  },
  {
    id: 5,
    name :'תפירה',
    category: 'art',
    date: '2027-03-28', 
    maxParticipants: 10, 
    isActive: true
  }
 

]; 
 
get activeCount(): number { 
  return this.workshops.filter( 
    workshop => workshop.isActive 
  ).length;
}

clearSearch(table: Table, input: HTMLInputElement): void {
  input.value = '';
  table.filterGlobal('', 'contains');
}

openAddDialog(): void {
  this.isEditMode = false;
  this.editingId = undefined;
  this.workshopForm.reset({
    name: '',
    category: '',
    date: null,
    maxParticipants: 1,
    isActive: true
  });
  this.dialogVisible = true;
}

openEditDialog(workshop: Workshop): void {
  this.isEditMode = true;
  this.editingId = workshop.id;
  this.workshopForm.patchValue({
    ...workshop,
    date: new Date(workshop.date)
  });
  this.dialogVisible = true;
}

saveWorkshop(): void {
  // 1. אם הטופס לא תקין - מסמנים את כל השדות כדי שיוצגו השגיאות
  if (this.workshopForm.invalid) {
    this.workshopForm.markAllAsTouched();
    return;
  }

  const formValue = this.workshopForm.getRawValue();
  const workshopData = {
    name: formValue.name ?? '',
    category: formValue.category ?? '',
    date: this.toDateString(formValue.date!),
    maxParticipants: formValue.maxParticipants ?? 1,
    isActive: formValue.isActive ?? true
  };

  if (this.isEditMode && this.editingId !== undefined) {
    // 3. מצב עריכה - מעדכנים את הסדנה הקיימת בעזרת map
    this.workshops = this.workshops.map(workshop =>
      workshop.id === this.editingId
        ? { ...workshop, ...workshopData }
        : workshop
    );
  } else {
    // 2. מצב הוספה - יוצרים id חדש ומוסיפים סדנה
    const newId = Math.max(0, ...this.workshops.map(w => w.id)) + 1;
    this.workshops = [...this.workshops, { id: newId, ...workshopData }];
  }

  this.messageService.add({
    severity: 'success',
    summary: 'הפעולה הצליחה',
    detail: this.isEditMode ? 'הסדנה עודכנה' : 'הסדנה נוספה'
  });

  // 4. סוגרים את ה-Dialog רק אחרי הצלחה
  this.dialogVisible = false;
  // 5. מאפסים את הטופס
  this.workshopForm.reset();
}

private toDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

askToDelete(workshop: Workshop): void {
  // TODO: אישור ומחיקה
  console.log('מחיקה', workshop);
}

}

 

