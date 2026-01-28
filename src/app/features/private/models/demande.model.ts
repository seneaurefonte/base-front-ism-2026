// Model (viewModel ou DTO) sont des classes 
    // TypeScript qui représentent la structure des données 
    // utilisées dans dans un composant. 
    //Type 
       //Classe  (attributs publics)
        //Syntaxe TypeScript pour définir une classe DemandeRV

      export enum SpecialiteModel {
            CARDIOLOGIE = 'Cardiologie',
            DERMATOLOGIE = 'Dermatologie',
            NEUROLOGIE = 'Neurologie',
            PEDIATRIE = 'Pédiatrie',
            RADIOLOGIE = 'Radiologie'
        }
       // Enumeration 
       export enum StatutDemandeModel {
            EN_ATTENTE = 'En attente',
            ACCEPTER = 'Acceptée',
            REJETER = 'Refusée'
        }
       // Interface(defaut)

       export interface DemandeListeRVModel {
            id: number;
            dateDemande: string;
            statut: StatutDemandeModel;
            heure: string;
            specialite: SpecialiteModel;
        }
       