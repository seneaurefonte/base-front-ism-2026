import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemandeListeRVModel, SpecialiteModel, StatutDemandeModel } from '../../models/demande.model';

@Component({
  selector: 'app-list-demande',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent {
    title: string = "Mes Demandes de RV";
    demandes:DemandeListeRVModel[] = [
        { id: 1, dateDemande: '2024-07-01', heure: '10:00', statut: StatutDemandeModel.ACCEPTER, specialite: SpecialiteModel.CARDIOLOGIE },
        { id: 2, dateDemande: '2024-07-05', heure: '14:00', statut: StatutDemandeModel.EN_ATTENTE, specialite: SpecialiteModel.DERMATOLOGIE },
        { id: 3, dateDemande: '2024-07-10', heure: '09:30', statut: StatutDemandeModel.REJETER, specialite: SpecialiteModel.NEUROLOGIE }
    ];
   
}
