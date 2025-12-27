
import { Component, ElementRef, ViewChild } from "@angular/core";
import { OnInit } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Itodo } from "../models/interface";
import { Istudent } from "../models/interface";
import { MatDialog } from "@angular/material/dialog";
import { GetConfirmComponent } from "../../get-confirm/get-confirm.component";



@Component({
    selector: "app-data",
    templateUrl: "./data.component.html",
    styleUrls: ["./data.component.scss"]
})

export class Datacomponent implements OnInit {

    todoarr: Itodo[] = [
        {
            todoitem: "html",
            todoid: "123"
        },
        {
            todoitem: "css",
            todoid: "1234"
        },
        {
            todoitem: "javascript",
            todoid: "12345"
        }
    ]


    stdarr: Istudent[] = [
        { fname: "Rahul", lname: "KL", email: "rahul@gmail.com", contact: 9876543210, id: "1" },
        { fname: "viral", lname: "Kohli", email: "virat@gmail.com", contact: 9546543210, id: "2" },
        { fname: "mahendra", lname: "dhoni", email: "mahendra@gmail.com", contact: 9871243210, id: "3" }
    ]



    isFormValid: boolean = false;
    product_name: string = "Dell";
    product_id: string = "123";

    ngOnInit(): void {
        setTimeout(() => {
            this.isFormValid = true
        }, 3000)
    }


    isineditmode: boolean = false

    searchvalue!: string

    editid!: string

    stdeditid!: string

    constructor(
        private _snackbar: MatSnackBar,
        private dialog: MatDialog
    ) { }


    @ViewChild("todoitem") todoitem!: ElementRef;

    @ViewChild("fname") fname!: ElementRef;
    @ViewChild("lname") lname!: ElementRef;
    @ViewChild("email") email!: ElementRef;
    @ViewChild("contact") contact!: ElementRef;



    onsearch(eve: Event): void {
        let val = (eve.target as HTMLInputElement).value;
        console.log(val)

    }


    onsearch1(ele: HTMLInputElement): void {
        console.log(ele.value)
        this.searchvalue = ele.value
    }


    findvalue!: string
    onfind(ele: HTMLInputElement): void {
        this.findvalue = ele.value
    }




    // TODO CRUD METHODS

    onsubmit() {
        if (this.todoitem.nativeElement.value.length > 0) {
            let todoobj = {
                todoitem: this.todoitem.nativeElement.value,
                todoid: Date.now().toString()
            }

            this.todoitem.nativeElement.value = "";

            this.todoarr.push(todoobj)

            this._snackbar.open(`The todo item if id ${todoobj.todoid} is created successfully`, "close", {
                horizontalPosition: "left",
                verticalPosition: "top",
                duration: 3000
            })
        }
    }

    trackById(index: number, todo: Itodo) {
        return todo.todoid
    }

    onRemove(id: string) {
        let getindex = this.todoarr.findIndex(t => t.todoid === id);
        this.todoarr.splice(getindex, 1)

        this._snackbar.open(`the todo item with id ${id} removed successfully`, "close", {
            horizontalPosition: "left",
            verticalPosition: "top",
            duration: 3000
        })
    }

    onEdit(todo: Itodo) {
        console.log(todo)
        this.stdeditid = todo.todoid
        this.todoitem.nativeElement.value = todo.todoitem
        this.isineditmode = true
    }

    onUpdate() {
        let updated_obj: Itodo = {
            todoitem: this.todoitem.nativeElement.value,
            todoid: this.stdeditid
        }
        this.todoitem.nativeElement.value = ''

        let getindex = this.todoarr.findIndex(t => t.todoid === updated_obj.todoid)

        this.todoarr[getindex] = updated_obj

        this.isineditmode = false

        this._snackbar.open(`The todoitem of id ${updated_obj.todoid} is updated successfully`, "close", {
            horizontalPosition: "left",
            verticalPosition: "top",
            duration: 3000
        })

    }






    // STUDENT CRUD METHODS

    onSubmitstudent() {
        if (this.fname.nativeElement.value.length > 0) {
            let student_obj = {
                fname: this.fname.nativeElement.value,
                lname: this.lname.nativeElement.value,
                email: this.email.nativeElement.value,
                contact: this.contact.nativeElement.value,
                id: Date.now().toString()
            }
            
            this.fname.nativeElement.value = "";
            this.lname.nativeElement.value = "";
            this.email.nativeElement.value = "";
            this.contact.nativeElement.value = "";

            this.stdarr.push(student_obj)
            this._snackbar.open(`The student with id ${student_obj.id} is created successfully`, "close", {
                horizontalPosition: "left",
                verticalPosition: "top",
                duration: 3000
            })
        }

    }


    onRemovestudent(id: string) {
        const dialogRef = this.dialog.open(GetConfirmComponent, {
            width: '350px',
            disableClose: true
        });

        dialogRef.afterClosed().subscribe((result: boolean) => {
            console.log(result);
            if (result) {
                let getindex = this.stdarr.findIndex(s => s.id === id);
                this.stdarr.splice(getindex, 1)
                this._snackbar.open(`The Student with id ${id} is Removed successfully`, "close", {
                    horizontalPosition: "left",
                    verticalPosition: "top",
                    duration: 3000
                })
            }
        });


    }



    onEditstudent(std: Istudent) {

        this.editid = std.id
        this.fname.nativeElement.value = std.fname;
        this.lname.nativeElement.value = std.lname;
        this.email.nativeElement.value = std.email;
        this.contact.nativeElement.value = std.contact;
        this.isineditmode = true;
    }

    onUpdatestudent() {
        let update_id = this.editid;

        let update_obj = {
            fname: this.fname.nativeElement.value,
            lname: this.lname.nativeElement.value,
            email: this.email.nativeElement.value,
            contact: this.contact.nativeElement.value,
            id: update_id
        }

        let getindex = this.stdarr.findIndex(s => s.id === update_id)

        this.stdarr[getindex] = update_obj;

        this.fname.nativeElement.value = "";
        this.lname.nativeElement.value = "";
        this.email.nativeElement.value = "";
        this.contact.nativeElement.value = "";

        this.isineditmode = false;

        this._snackbar.open(`The student with id ${update_obj.id} is updated successfully`, "close", {
            horizontalPosition: "left",
            verticalPosition: "top",
            duration: 3000
        })
    }

}