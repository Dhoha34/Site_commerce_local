import { Component } from '@angular/core';

@Component({
  selector: 'app-legal-mentions',
  imports: [],
  templateUrl: './legal-mentions.component.html',
  styleUrl: './legal-mentions.component.css'
})
export class LegalMentionsComponent {

  name: string = "Les Pépites de Frontignan";
  address: string = "10 Rue du Port, 34110 Frontignan, France";
  phone: string = "06 22 07 08 09";
  mail: string = "contact-service@frontignan.com";
  siret: string = "123 456 789 00000";
  team: string = "L'équipe des Pépites de Frontignan";
  host: string = "Beweb Fondespierre, 59 avenue de Toulouse Montpellier";
  title: string = "Loi du 6 janvier 1978 relative à l’informatique et aux libertés";
  law: string = "Les données personnelles collectées sur notre site ont pour objet de rendre fonctionnel le formulaire de contact et de répondre à vos questions.";
  text: string = "Conformément à la loi informatique et libertés du 6 janvier 1978 modifiée par la loi du 6 aout 2004, nous vous informons que les données recueillies par l’intermédiaire d’un formulaire ne sauraient, en aucun cas, être transmises, à titre gratuit ou onéreux, à des tiers personnes physiques ou morales autre que Les Pépites de Frontignan.";
  property: string = "Propriété intellectuelle";
  para: string = "En vertu de l’article L.122-4 du code de la propriété intellectuelle « Toute représentation ou reproduction intégrale ou partielle faite sans le consentement de l’auteur ou de ses ayants droit ou ayants cause est illicite. Il en est de même pour la traduction, l’adaptation ou la transformation, l’arrangement ou la reproduction par un art ou un procédé quelconque. »";
  parag: string = "Toute reproduction et/ou représentation totale ou partielle du site Internet par quelque procédé que ce soit, sans l’autorisation expresse, écrite et préalable de leur propriétaire, est interdite, et est constitutif de contrefaçon. Il en est de même des bases de données figurant sur le site Internet, qui sont protégées par les dispositions de la loi du 1er juillet 1998 portant transposition dans le Code de la propriété intellectuelle de la directive européenne du 11 mars 1996 relative à la protection juridique des bases de données.";
}
