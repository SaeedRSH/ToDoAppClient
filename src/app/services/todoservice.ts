import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { ToDoItem } from '../models/todo.model';
import { baseUrl } from '../Shared/environment.constants';
import { MESSAGES } from '../Shared/messages.constants';

@Injectable({
  providedIn: 'root'
})
export class ToDoService  {

  // Reactive state management using signals
    todos = signal<ToDoItem[]>([]);              // Holds the current list of todo items
    errorMessage = signal<string | null>(null);  // Holds the latest error message (if any)
    loading = signal<boolean>(false);            // Indicates if an HTTP request is in progress
    messages = MESSAGES;                         // Imported constants for error messages

  constructor(private http: HttpClient) {}

    /** 🔄 Fetch all ToDo items from the server */
  getAllToDoItems(): Observable<ToDoItem[]> {
    this.loading.set(true);
    this.errorMessage.set(null);

    return this.http.get<ToDoItem[]>(baseUrl).pipe(
      tap(items => {
        this.todos.set(items);                 // Update the signal with received items
        this.loading.set(false);
      }),
      catchError(err => {
        this.handleError(err);                 // Centralized error handling
        return throwError(() => err);
      })
    );
  }

  /** Add a new ToDo item */
addToDoItem(todo: { title: string, dueDate?: string, isCompleted: boolean }): Observable<ToDoItem> {
  this.loading.set(true);
  this.errorMessage.set(null);


  return this.http.post<ToDoItem>(baseUrl, todo).pipe(
    tap(created => {
      // Append the new todo to the current list
      this.todos.update(curr => [...curr, created]);
      this.loading.set(false);
    }),
         catchError(err => {
        this.handleError(err);
        return throwError(() => err);
      })

  );
}

 /** Update an existing ToDo item */
updateToDoItem(updatedItem: ToDoItem): Observable<ToDoItem> {
  this.loading.set(true);
  this.errorMessage.set(null);

  return this.http.put<ToDoItem>(`${baseUrl}/${updatedItem.id}`, updatedItem).pipe(
    tap((item) => {
      // Replace the updated item in the list
      this.todos.update(curr =>
        curr.map(todo => (todo.id === item.id ? item : todo))
      );
      this.loading.set(false);
    }),
    catchError(err => {
      this.handleError(err);
      return throwError(() => err);
    })
  );
}

 /**  Delete a ToDo item by ID **/
deleteToDoItem(id: number): Observable<boolean> {
  this.loading.set(true);
  this.errorMessage.set(null);

  return this.http.delete<boolean>(`${baseUrl}/${id}`).pipe(
    tap((success) => {
      if (success) {
        // Remove item from list only if deletion was confirmed
        this.todos.update(old => old.filter(todo => todo.id !== id));
      }
      this.loading.set(false);
    }),
       catchError(err => {
        this.handleError(err);
        return throwError(() => err);
      })
  );
}

   /** Centralized error handler for all HTTP calls */
  private handleError(error: any) {
    this.loading.set(false);

    const message =
      error.error?.message ||
      error.message ||
      this.messages.ERROR.UNKNOWN 
    this.errorMessage.set(message);
  }

}






