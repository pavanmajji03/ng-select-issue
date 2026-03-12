import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

interface SelectOption {
  value: string;
  label: string;
}

interface FieldRow {
  id: number;
  fieldName: string | null;
  fieldType: string | null;
  categories: string[];
  duplicate: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, NgSelectModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  validationFlag = false;
  private nextId = 1;

  readonly fieldNameOptions: SelectOption[] = [
    { value: 'temperature',   label: 'Temperature'   },
    { value: 'pressure',      label: 'Pressure'      },
    { value: 'flow_rate',     label: 'Flow Rate'     },
    { value: 'viscosity',     label: 'Viscosity'     },
    { value: 'density',       label: 'Density'       },
    { value: 'ph_level',      label: 'pH Level'      },
    { value: 'humidity',      label: 'Humidity'      },
    { value: 'concentration', label: 'Concentration' },
  ];

  readonly fieldTypeOptions: SelectOption[] = [
    { value: 'numeric',              label: 'Numeric Input'     },
    { value: 'text',                 label: 'Text Input'        },
    { value: 'drop_down',            label: 'Single Select'     },
    { value: 'drop_down_multiselect',label: 'Multi Select'      },
    { value: 'calculated_input',     label: 'Calculated Input'  },
    { value: 'text_area',            label: 'Textarea'          },
    { value: 'date',                 label: 'Date Input'        },
  ];

  readonly categoryOptions: SelectOption[] = [
    { value: 'critical',  label: 'Critical'  },
    { value: 'standard',  label: 'Standard'  },
    { value: 'optional',  label: 'Optional'  },
    { value: 'derived',   label: 'Derived'   },
    { value: 'external',  label: 'External'  },
  ];

  rows: FieldRow[] = [
    { id: this.nextId++, fieldName: 'temperature', fieldType: 'numeric',  categories: ['critical', 'standard'], duplicate: false },
    { id: this.nextId++, fieldName: 'pressure',    fieldType: 'numeric',  categories: ['standard'],             duplicate: false },
    { id: this.nextId++, fieldName: 'ph_level',    fieldType: 'text',     categories: ['optional'],             duplicate: false },
    { id: this.nextId++, fieldName: null,           fieldType: null,       categories: [],                       duplicate: false },
  ];

  addRow(): void {
    this.rows.unshift({ id: this.nextId++, fieldName: null, fieldType: null, categories: [], duplicate: false });
    this.checkDuplicates();
  }

  removeRow(index: number): void {
    this.rows.splice(index, 1);
    this.checkDuplicates();
  }

  onFieldNameChange(row: FieldRow): void {
    this.checkDuplicates();
    // Auto-assign field type based on field name (mirrors original app behaviour)
    const numericFields = ['temperature', 'pressure', 'flow_rate', 'density'];
    const calcFields    = ['concentration'];
    if (row.fieldName && numericFields.includes(row.fieldName)) {
      row.fieldType = 'numeric';
    } else if (row.fieldName && calcFields.includes(row.fieldName)) {
      row.fieldType = 'calculated_input';
    }
  }

  validate(): void {
    this.validationFlag = true;
  }

  reset(): void {
    this.validationFlag = false;
    this.rows.forEach(r => { r.fieldName = null; r.fieldType = null; r.categories = []; r.duplicate = false; });
  }

  /** Mirrors the original app: open upward when near the bottom of a long list */
  // getDropdownPosition(index: number, total: number): 'top' | 'auto' {
  //   return (index + 3 > total) ? 'top' : 'auto';
  // }

  private checkDuplicates(): void {
    const seen = new Set<string>();
    this.rows.forEach(row => {
      if (row.fieldName) {
        row.duplicate = seen.has(row.fieldName);
        seen.add(row.fieldName);
      } else {
        row.duplicate = false;
      }
    });
  }
}
