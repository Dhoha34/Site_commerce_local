export interface User{
    id_usager: number;
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    mot_de_passe: string;
    nb_visite: number;
    nb_commentaires: number;
    isCommercant: number;
}

export interface Commercant{
    id_commercant: number;
    nom: string;
    prenom: string;
    email: string;
    mot_de_passe: string;
}