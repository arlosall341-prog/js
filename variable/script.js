  // =========================================================================
        // FONCTIONS DE MANIPULATION DE CHAÎNES
        // =========================================================================
        
        // 1. Inverser une chaîne de caractères
        function inverserChaine(chaine) {
            return chaine.split('').reverse().join('');
        }
        
        // 2. Compter les caractères
        function compterCaracteres(chaine) {
            return chaine.length;
        }
        
        // 3. Mise en majuscules des mots
        function majusculesMots(phrase) {
            return phrase
                .split(' ')
                .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase())
                .join(' ');
        }
        
        // =========================================================================
        // FONCTIONS DE TABLEAU
        // =========================================================================
        
        // 4. Trouver le maximum et le minimum
        function trouverMax(tableau) {
            if (tableau.length === 0) return null;
            return Math.max(...tableau);
        }
        
        function trouverMin(tableau) {
            if (tableau.length === 0) return null;
            return Math.min(...tableau);
        }
        
        // 5. Somme d'un tableau
        function sommeTableau(tableau) {
            return tableau.reduce((acc, valeur) => acc + valeur, 0);
        }
        
        // 6. Filtrer un tableau
        function filtrerTableau(tableau, condition) {
            return tableau.filter(condition);
        }
        
        // =========================================================================
        // FONCTIONS MATHÉMATIQUES
        // =========================================================================
        
        // 7. Factorielle
        function factorielle(n) {
            if (n < 0) return null;
            if (n === 0 || n === 1) return 1;
            
            let resultat = 1;
            for (let i = 2; i <= n; i++) {
                resultat *= i;
            }
            return resultat;
        }
        
        // 8. Vérification des nombres premiers
        function estPremier(n) {
            if (n <= 1) return false;
            if (n <= 3) return true;
            if (n % 2 === 0 || n % 3 === 0) return false;
            
            for (let i = 5; i * i <= n; i += 6) {
                if (n % i === 0 || n % (i + 2) === 0) return false;
            }
            return true;
        }
        
        // 9. Suite de Fibonacci
        function fibonacci(nbTermes) {
            if (nbTermes <= 0) return [];
            if (nbTermes === 1) return [0];
            if (nbTermes === 2) return [0, 1];
            
            const suite = [0, 1];
            for (let i = 2; i < nbTermes; i++) {
                suite.push(suite[i - 1] + suite[i - 2]);
            }
            return suite;
        }
        
        // =========================================================================
        // FONCTIONS DE TEST
        // =========================================================================
        
        function testerInverser() {
            const input = document.getElementById('chaineInverser').value;
            const resultat = inverserChaine(input);
            document.getElementById('resultInverser').innerHTML = 
                `Chaîne originale: "${input}"<br>Chaîne inversée: "${resultat}"`;
        }
        
        function testerCompter() {
            const input = document.getElementById('chaineCompter').value;
            const resultat = compterCaracteres(input);
            document.getElementById('resultCompter').innerHTML = 
                `"${input}" contient ${resultat} caractères`;
        }
        
        function testerMajuscules() {
            const input = document.getElementById('phraseMajuscules').value;
            const resultat = majusculesMots(input);
            document.getElementById('resultMajuscules').innerHTML = 
                `Original: "${input}"<br>Avec majuscules: "${resultat}"`;
        }
        
        function testerMaxMin() {
            const input = document.getElementById('tableauNombres').value;
            const tableau = input.split(',').map(Number);
            const max = trouverMax(tableau);
            const min = trouverMin(tableau);
            document.getElementById('resultMaxMin').innerHTML = 
                `Tableau: [${tableau.join(', ')}]<br>Maximum: ${max}<br>Minimum: ${min}`;
        }
        
        function testerSomme() {
            const input = document.getElementById('tableauSomme').value;
            const tableau = input.split(',').map(Number);
            const resultat = sommeTableau(tableau);
            document.getElementById('resultSomme').innerHTML = 
                `Tableau: [${tableau.join(', ')}]<br>Somme: ${resultat}`;
        }
        
        function testerFiltrer() {
            const inputTableau = document.getElementById('tableauFiltrer').value;
            const conditionInput = document.getElementById('conditionFiltrer').value;
            const tableau = inputTableau.split(',').map(Number);
            
            let condition;
            if (conditionInput === '>4') {
                condition = x => x > 4;
            } else if (conditionInput === '<5') {
                condition = x => x < 5;
            } else if (conditionInput === 'pair') {
                condition = x => x % 2 === 0;
            } else {
                condition = x => x > 4; // défaut
            }
            
            const resultat = filtrerTableau(tableau, condition);
            document.getElementById('resultFiltrer').innerHTML = 
                `Tableau: [${tableau.join(', ')}]<br>Condition: ${conditionInput}<br>Résultat: [${resultat.join(', ')}]`;
        }
        
        function testerFactorielle() {
            const input = parseInt(document.getElementById('nombreFactorielle').value);
            const resultat = factorielle(input);
            document.getElementById('resultFactorielle').innerHTML = 
                `${input}! = ${resultat}`;
        }
        
        function testerPremier() {
            const input = parseInt(document.getElementById('nombrePremier').value);
            const resultat = estPremier(input);
            document.getElementById('resultPremier').innerHTML = 
                `${input} ${resultat ? 'est' : "n'est pas"} un nombre premier`;
        }
        
        function testerFibonacci() {
            const input = parseInt(document.getElementById('termesFibonacci').value);
            const resultat = fibonacci(input);
            document.getElementById('resultFibonacci').innerHTML = 
                `Fibonacci (${input} termes): [${resultat.join(', ')}]`;
        }
        
        function toutTester() {
            testerInverser();
            testerCompter();
            testerMajuscules();
            testerMaxMin();
            testerSomme();
            testerFiltrer();
            testerFactorielle();
            testerPremier();
            testerFibonacci();
        }
        
        // Tests initiaux
        document.addEventListener('DOMContentLoaded', function() {
            console.log("=== Tests initiaux des fonctions ===");
            console.log("1. Inverser 'bonjour':", inverserChaine("bonjour"));
            console.log("2. Compter 'JavaScript':", compterCaracteres("JavaScript"));
            console.log("3. Majuscules 'bonjour le monde':", majusculesMots("bonjour le monde"));
            
            const nombres = [3, 7, 2, 9, 1, 5];
            console.log("4. Maximum:", trouverMax(nombres));
            console.log("   Minimum:", trouverMin(nombres));
            console.log("5. Somme:", sommeTableau(nombres));
            console.log("6. Filtre > 4:", filtrerTableau(nombres, x => x > 4));
            
            console.log("7. Factorielle de 5:", factorielle(5));
            console.log("8. 17 est premier?", estPremier(17));
            console.log("8. 15 est premier?", estPremier(15));
            console.log("9. Fibonacci 8 termes:", fibonacci(8));
        });