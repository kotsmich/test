import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-product-form',
  templateUrl: './add-product-form.component.html',
  styleUrls: ['./add-product-form.component.scss']
})
export class AddProductFormComponent implements OnInit {
  @Input() visible = false;
  @Output() hideDialog = new EventEmitter();
  @Output() formSubmited = new EventEmitter();
  public productForm: FormGroup;
  public types = [
    'Food',
    'Product',
    'Market Item',
];
  constructor(private fb: FormBuilder) {}

  ngOnInit() {
   this.productForm = this.fb.group({
      name: this.fb.control(''),
      type: this.fb.control(''),
      quantity: this.fb.control(''),
      price: this.fb.control(''),
      initialPrice: this.fb.control('')
    })
  }

  submit() {
    this.formSubmited.emit(this.productForm.value);
  }
}
