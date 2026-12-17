---
title: "Prise de rendez-vous en ligne : le site plutôt que le logiciel"
titreSeo: "Prise de rendez-vous en ligne : le site ou le logiciel ?"
slug: "prise-de-rendez-vous-en-ligne-site-ou-logiciel"
date: "2026-12-06"
author: "Killian Lecrut"
authorRole: "Développeur web indépendant"
category: "prise de rendez-vous"
tags: ["prise de rendez-vous", "agenda", "site internet", "automatisation", "soins holistiques"]
excerpt: "Terrasigne prenait ses rendez-vous par message. Le site les prend maintenant à sa place, avec son agenda, ses règles et ses documents — sans logiciel de plus à tenir à jour."
resumeSeo: "Comment un site prend les rendez-vous à la place d'une praticienne : agenda Google, créneaux réels, rappels, documents joints, annulation. Le cas Terrasigne."
featuredImage: "/shots/terrasigne.webp"
readingTime: "7 min"
---

## Le point de départ : un message à la fois

Terrasigne, soins holistiques en Guadeloupe. On s’est rencontrés par une connaissance commune, au moment où elle montait son activité. Elle avait un projet simple à raconter : ses soins, sa façon de travailler, ce qu’elle propose.

On est donc partis sur [un site vitrine](/services/site-vitrine/) — mais pas un site figé. Un site avec un [espace d’administration](/app-gestion/) que j’héberge sur [mon propre serveur](/hebergement/), dans lequel elle modifie elle-même ses photos, ses prestations et les articles de son journal. L’identité visuelle, c’est elle qui l’a choisie : je lui ai donné des maquettes, elle a tranché sur les couleurs et les ambiances. Son site ne ressemble pas au mien, et c’est exactement ce qu’on cherchait.

Ça a tenu un moment. Puis son activité s’est développée, et le problème a changé de nature.

## Le vrai problème n’était pas le site

Elle prenait ses rendez-vous par téléphone et par message. Un message pour demander, un autre pour proposer un créneau, un troisième pour confirmer. Entre deux clientes, le soir, le dimanche.

Trois conséquences, que tous ceux qui travaillent seuls connaissent :

- un rendez-vous noté à un endroit, un autre ailleurs, et un troisième dans la tête ;
- des créneaux proposés « à l’aveugle », parce que l’agenda n’est pas sous les yeux au moment de répondre ;
- un rappel à faire à la main la veille, quand on y pense.

Ce n’était plus un problème de vitrine. C’était un problème d’organisation — et c’est au site de s’en occuper.

## Ce que le site fait maintenant

Le principe tient en une phrase : **son agenda Google est la seule vérité, et le site le lit.**

- **Les créneaux proposés sont les vrais.** Le site interroge son agenda, en déduit les disponibilités selon la durée de la prestation choisie, et n’affiche que ce qui est libre. Deux personnes ne peuvent pas réserver le même créneau, même à quelques secondes d’écart.
- **La confirmation part seule.** Le client reçoit un email immédiatement, et l’agenda de la praticienne se met à jour dans la seconde.
- **Certains rendez-vous demandent un document.** Un questionnaire, une fiche à remplir : ils sont joints automatiquement à l’email que le client reçoit. Elle n’a plus à les envoyer à la main, ni à relancer ceux qui ont oublié de le faire.
- **Un rappel part 24 heures avant.** Les oublis ne disparaissent pas, mais ils diminuent nettement.
- **Chaque soir à 18 heures, elle reçoit la liste de ses rendez-vous du lendemain.** Un email, une lecture, et sa journée est cadrée.
- **Chacun peut annuler, avec des règles.** Elle depuis son espace, le client depuis le lien reçu par email, avec un délai minimum à respecter. Le lien est signé d’un jeton propre à chaque rendez-vous : personne ne peut annuler celui d’un autre.

Un dernier détail, qui compte dans son métier : les créneaux très tôt le matin ou tard le soir sont majorés. La règle est écrite une fois dans le site, et appliquée à chaque réservation — elle n’a plus à l’expliquer au téléphone.

## Pourquoi un site, et pas un logiciel de rendez-vous

La question est légitime : il existe des logiciels qui font ça, et certains le font bien.

Ce qui a décidé, c’est tout le reste. Ce site connaît ses soins, ses durées, ses documents, ses textes, ses photos. Un logiciel de rendez-vous sait gérer des rendez-vous ; il ne sait pas quel formulaire envoyer avant un soin, ni comment raconter son activité, ni à quoi ressemble son site.

Et un logiciel de plus, c’est un compte de plus, un endroit de plus où aller voir, une chose de plus à tenir à jour. Ici, tout est au même endroit : la page qu’on lit et l’agenda qu’on remplit.

## Ce que ça n’a pas résolu

- **Les absences.** Un rappel réduit les oublis, il ne les supprime pas. Quelqu’un qui ne vient pas sans prévenir reste possible.
- **Les cas particuliers.** Un rendez-vous à cheval sur deux prestations, une urgence, un client sans adresse email : elle reprend la main. C’est normal, et c’est prévu.
- **L’encaissement.** Aujourd’hui, le paiement se fait sur place. La suite est décidée : paiement en ligne, avec la possibilité de demander un acompte à la réservation. Ce n’est pas encore en ligne — je le dis parce que la page ne doit pas promettre plus que ce qui existe.

## Ce que j’en retiens

Un site de rendez-vous ne se juge pas au nombre de fonctionnalités. Il se juge à une chose : est-ce que la personne arrête de faire le secrétariat ?

Pour elle, la réponse est oui. Et le site a changé de nature en même temps que son activité : une vitrine qu’elle modifiait elle-même au départ, aujourd’hui un outil qui travaille pendant qu’elle soigne. C’est le même site, avec une couche de plus.

Si votre problème ressemble au sien, c’est [le site qui prend les rendez-vous](/services/outil-en-ligne/) — avec vos règles, votre agenda et vos documents. Les autres projets sont sur la page [réalisations](/realisations/).

---

*Écrit par [Killian Lecrut](/a-propos/), développeur web indépendant en Guadeloupe. Les six sites dont je parle sont sur la page [réalisations](/realisations/).*
