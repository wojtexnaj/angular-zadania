import { Component } from '@angular/core';

@Component({
  selector: 'app-zadania',
  templateUrl: './zadania.component.html',
  styleUrl: './zadania.component.scss',
  standalone: false,
})
export class ZadaniaComponent {
  // Spłaszczanie tablicy
  protected get flattenArray(): number[] {
    const array = [
      [1, 2, 3],
      [4, 5, 6],
    ].flat();
    return array;
  }

  // Zamiana zmiennych w jednej linii
  protected get variableReplacement(): string {
    let a = 10;
    let b = 20;
    [a, b] = [b, a];
    return `let a: ${a}; let b: ${b}`;
  }

  // Znajdź najczęściej występujące liczby
  protected input = '';
  protected get findMostFrequentNumbers(): string {
    const arr = [...this.input];
    const counts = {} as any;
    arr.forEach((num) => {
      // Zliczanie wystąpień
      counts[num] = (counts[num] || 0) + 1;
    });

    let maxCount = 0;
    // Znalezienie maksymalnej liczby wystąpień
    for (const num in counts) {
      if (counts[num] > maxCount) {
        maxCount = counts[num];
      }
    }

    const result = [];
    // WAŻNE: W tym kroku zbieramy WSZYSTKIE liczby, których
    // liczba wystąpień jest równa maxCount.
    for (const num in counts) {
      if (counts[num] === maxCount) {
        // Jeśli '1' i '2' wystąpiły 3 razy, obie zostaną dodane
        result.push(Number(num));
      }
    }

    return result.join(',');
  }

  // Pobierz usera - Promise
  protected user: any = null;
  protected loading = false;
  private fetchUserData(userId: number): Promise<unknown> {
    return new Promise((resolve, reject) => {
      this.loading = true;
      setTimeout(() => {
        if (userId === 1) {
          this.loading = false;
          resolve({ id: 1, name: 'John Doe', email: 'john@example.com' });
        } else {
          reject(new Error('Użytkownik nie znaleziony!'));
        }
      }, 2000);
    });
  }

  async displayUser(id: number): Promise<void> {
    try {
      const user = await this.fetchUserData(id);
      this.user = user;
      console.log('Dane użytkownika:', user);
    } catch (error: any) {
      console.error('Błąd podczas pobierania:', error.message);
    }
  }

  // Czy są anagramami?
  protected text1 = '';
  protected text2 = '';
  protected get areAnagrams(): boolean {
    return !this.text1 || !this.text2
      ? false
      : this.text1.split('').sort().join('') ===
          this.text2.split('').sort().join('');
  }

  // Unikalne elementy
  protected elements = '';
  protected get uniqElements(): string {
    return [...new Set(this.elements.split(''))].join('');
  }

  // Debounce
  protected debounceTime = 1;
  private timeout: any = null;
  protected debounceFunc(event: any): void {
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      alert(event.target.value);
      clearTimeout(this.timeout);
    }, this.debounceTime * 1000);
  }
}
