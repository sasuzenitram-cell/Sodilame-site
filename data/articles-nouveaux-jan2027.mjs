// ---------------------------------------------------------------------------
// Livraison du 1er janvier 2027 — article n° 10 du calendrier de publication
// Cible : réparation chambre froide (70/mois, diff. 6) · dépannage chambre froide
// ---------------------------------------------------------------------------

export const articlesNouveauxJan2027 = [
  {
    slug: 'reparation-chambre-froide-pannes-frequentes',
    photo: null,
    titre: "Réparation de chambre froide : les six pannes qui reviennent, et ce qu'elles annoncent",
    titreSeo: "Réparation de chambre froide : les 6 pannes fréquentes | SODILAME",
    description:
      "Températures qui remontent, givre, groupe qui ne s'arrête plus, flaque au sol : six symptômes de chambre froide, ce qu'ils annoncent et ce qu'il faut vérifier.",
    date: '2027-01-01',
    dateAffichee: '1er janvier 2027',
    categorie: 'Entretien',
    resume:
      "Une chambre froide ne tombe presque jamais en panne d'un coup : elle dérive, et c'est la dérive qui coûte cher. Les six symptômes que nous trouvons le plus souvent, et ce que vous pouvez vérifier vous-même avant d'appeler.",
    corps: `
<p>« La chambre froide est tombée en panne. » C'est l'appel que nous recevons. Et la plupart du temps, ce n'est pas tout à fait vrai : elle n'est pas tombée, elle descendait depuis des semaines, et personne ne l'a vue descendre.</p>
<p>Une installation qui lâche d'un coup, cela existe — un ventilateur grillé, une sonde coupée, une protection qui déclenche. Mais c'est la minorité de nos interventions. La majorité, ce sont des <b>dérives</b> : deux degrés de plus entre deux dégivrages, un groupe qui tourne un peu plus longtemps chaque semaine, du givre là où il n'y en avait pas l'an dernier. Rien ne s'arrête, rien ne sonne. Et c'est exactement pour cette raison que ça finit par coûter cher.</p>

<h2>Pourquoi une dérive coûte plus cher qu'une panne franche</h2>
<p>Une panne franche est brutale, mais honnête. Vous la voyez, vous appelez, on répare, et vous savez ce que vous avez perdu. Une dérive, elle, se paie trois fois, et les trois fois sont invisibles.</p>
<ul>
<li><b>En marchandise.</b> Une chambre à +6 °C ne sent pas mauvais et ne fait pas de bruit. Les denrées y vieillissent simplement plus vite que prévu, et la casse se dilue dans les pertes ordinaires sans qu'on l'attribue jamais au froid.</li>
<li><b>En conformité.</b> Ce n'est pas la chambre qui est jugée lors d'un contrôle, ce sont les denrées qu'elle contient. Une installation qui tient +6 °C au lieu de +3 °C met hors limite tout ce qui demande +4 °C, sans aucun signal pour vous prévenir.</li>
<li><b>En matériel.</b> C'est le poste le plus lourd. Un compresseur qui ne s'arrête plus travaille en continu, s'échauffe, et se détruit lentement. Nous remplaçons régulièrement des compresseurs qui auraient tenu des années si un condenseur avait été nettoyé ou un joint de porte remplacé au bon moment.</li>
</ul>
<p>C'est la logique de tout notre métier : une dérive détectée est une réparation, une dérive ignorée devient un remplacement.</p>

<h2>Ce que votre relevé de température ne voit pas</h2>
<p>Vous relevez la température tous les matins, vous la notez, et elle est bonne. C'est probablement exact. Et cela ne prouve pas grand-chose. Trois raisons, que nous constatons sonde en main :</p>
<ul>
<li><b>L'heure du relevé.</b> Le matin, la chambre a passé la nuit porte fermée, sans chargement et sans ouverture. C'est son meilleur moment de la journée. Le moment qui compte est en fin de service, après vingt ouvertures de porte et une livraison rentrée en vrac.</li>
<li><b>Ce que l'afficheur affiche.</b> La régulation lit l'air à l'endroit précis où se trouve sa sonde, très souvent dans le flux de l'évaporateur, c'est-à-dire à l'endroit le plus froid de la chambre. La température des denrées — surtout au fond, en hauteur, et au cœur d'un carton plein — peut être sensiblement au-dessus.</li>
<li><b>Le cycle de dégivrage.</b> Pendant et juste après un dégivrage, la température monte : c'est normal et c'est prévu. Ce qui n'est pas normal, c'est qu'elle ne redescende plus au niveau où elle redescendait l'année précédente. Un relevé quotidien à heure fixe ne verra jamais cette différence-là.</li>
</ul>
<p>D'où le seul relevé qui détecte vraiment une dérive, et il ne coûte rien : <b>notez la valeur la plus haute de la journée, pas celle du matin</b>. La quasi-totalité des régulations mémorise les températures extrêmes depuis la dernière remise à zéro ; il suffit de savoir quelle touche la rappelle, et nous la montrons à l'équipe quand nous passons. Une chambre dont le maximum journalier gagne un degré par mois est en train de tomber en panne, même si elle affiche la bonne valeur chaque matin.</p>
<p>C'est aussi ce qui rend un relevé crédible devant un contrôle : des valeurs qui varient un peu, qui montent les jours de livraison et redescendent ensuite, racontent une cuisine réelle. Nous détaillons ce point dans notre <a href="/conseils/temperatures-haccp-restauration">mémo sur les températures en restauration</a> et dans notre article sur le <a href="/conseils/plan-de-maitrise-sanitaire-restaurant">plan de maîtrise sanitaire</a>.</p>

<h2>Les six symptômes, et ce qu'ils annoncent</h2>

<h3>1. Les températures remontent, lentement</h3>
<p><b>Ce que vous observez :</b> la chambre tient, mais plus comme avant. Elle met plus longtemps à redescendre après une ouverture, et le point bas de la journée n'est plus le même.</p>
<p><b>Ce que ça veut dire :</b> soit elle produit moins de froid, soit elle en perd davantage. Dans l'ordre où nous les trouvons : un condenseur encrassé (de loin la première cause), un joint de porte qui ne ferme plus, une charge de fluide insuffisante — donc une fuite —, un évaporateur pris en glace, une régulation déréglée, ou tout simplement une chambre à qui l'on demande plus qu'à l'origine.</p>
<p><b>Ce que vous pouvez vérifier :</b> l'état du condenseur, qui est la grille à ailettes du groupe. En cuisine, il se charge de poussière et de graisse en quelques mois, et une grille encrassée est exactement l'équivalent d'un radiateur couvert : la machine n'arrive plus à évacuer sa chaleur. Vérifiez aussi que rien n'a été stocké contre le groupe ni devant ses entrées d'air — cartons, films, palettes.</p>
<p><b>Ce qui relève du frigoriste :</b> les pressions, la surchauffe, le sous-refroidissement, et la recherche de fuite. Ce sont ces mesures qui distinguent une chambre qui manque de fluide d'une chambre qui manque d'air.</p>

<h3>2. Du givre là où il n'y en avait pas</h3>
<p><b>Ce que vous observez :</b> l'évaporateur est pris, ou de la glace apparaît au plafond, sur le sol sous l'évaporateur, ou le long des tuyauteries.</p>
<p><b>Ce que ça veut dire :</b> du givre en quantité modérée sur un évaporateur est normal, c'est de l'humidité de l'air qui se dépose, et c'est précisément ce que le dégivrage est là pour enlever. Du givre excessif signifie l'un de ces trois cas : le dégivrage ne fait plus son travail (résistance, horloge, sonde de fin de dégivrage), de l'air humide entre en permanence (joint, lanières, porte restée ouverte pendant le service), ou la charge de fluide est insuffisante. Ce dernier cas a une signature que nous reconnaissons : le givre n'est pas réparti sur tout l'évaporateur, il se concentre d'un côté, ou il remonte sur la conduite d'aspiration jusqu'au groupe.</p>
<p><b>Ce que vous pouvez vérifier :</b> que la porte ferme réellement, que les lanières ou le rideau d'air sont complets, et combien de dégivrages sont programmés par jour. Une chambre qui travaille dans une cuisine humide et dont la porte s'ouvre quarante fois par service a besoin de plus de dégivrages qu'une chambre de réserve. Ce réglage se change, et il est souvent resté celui de la mise en service.</p>
<p><b>Ce qui relève du frigoriste :</b> tout ce qui est dans le circuit, et le diagnostic entre « le dégivrage ne fonctionne plus » et « il manque du fluide », qui ne se tranche pas à l'œil.</p>

<h3>3. Le groupe ne s'arrête jamais</h3>
<p><b>Ce que vous observez :</b> plus de silence. Vous ne savez plus dire quand le groupe s'arrête.</p>
<p><b>Ce que ça veut dire :</b> c'est le symptôme le plus simple à constater et le plus fiable de tous. Une installation saine s'arrête : elle atteint sa consigne, elle coupe, elle repart. Un groupe qui tourne en continu dit une seule chose — il n'arrive plus à atteindre la consigne — et il ne reste que deux familles de causes : on lui demande trop, ou il ne peut plus produire assez.</p>
<p><b>Ce que vous pouvez vérifier :</b> ce qu'on lui demande. Des denrées encore chaudes rentrées en chambre froide sont la première cause que nous rencontrons, et elles ne ratent pas seulement leur propre refroidissement : elles sortent tout le stock de ses températures et chargent l'évaporateur en givre. C'est le rôle d'une cellule, et nous expliquons comment la dimensionner dans <a href="/conseils/dimensionner-cellule-refroidissement-rapide">un article dédié</a>. Vérifiez aussi la température du local où se trouve le groupe : un groupe logé dans un réduit sans ventilation, ou sous un plafond où monte la chaleur des cuissons, respire son propre air chaud.</p>
<p><b>Ce qui relève du frigoriste :</b> la mesure du temps de fonctionnement réel sur un cycle complet, et la part qui revient à la charge thermique plutôt qu'à la machine.</p>

<h3>4. Une flaque au sol</h3>
<p><b>Ce que vous observez :</b> de l'eau devant la chambre, sous l'évaporateur, ou sous le groupe d'une vitrine.</p>
<p><b>Ce que ça veut dire :</b> dans presque tous les cas, c'est de l'eau de dégivrage qui n'est pas partie où elle devait partir. Bac à condensats plein, tuyau d'évacuation bouché, pincé, ou pris en glace sur son parcours, pente insuffisante, siphon désamorcé. Il arrive aussi que l'évacuation soit saine et que la flaque vienne d'un évaporateur trop givré, dont le dégivrage produit plus d'eau d'un coup que le bac n'en peut recevoir : la flaque est alors le symptôme n° 2 qui déborde.</p>
<p><b>Ce que vous pouvez vérifier :</b> le bac et la sortie du tuyau, qui se nettoient sans outil. C'est l'endroit le plus souvent oublié des plans de nettoyage — un bac à condensats plein depuis des mois est un classique de nos interventions, et c'est aussi un des points que relève un <a href="/conseils/controle-hygiene-restaurant">contrôle d'hygiène</a>. Vérifiez également qu'aucun carton n'écrase le tuyau derrière l'appareil.</p>
<p><b>Ce qui relève du frigoriste, et vite :</b> toute eau qui s'approche d'une alimentation électrique, d'un coffret ou du moteur de ventilateur. Là, on ne diagnostique pas, on coupe et on appelle.</p>

<h3>5. Un bruit nouveau</h3>
<p><b>Ce que vous observez :</b> un bruit qui n'y était pas. Sifflement, cognement, ronflement, cliquetis, vibration.</p>
<p><b>Ce que ça veut dire :</b> c'est le seul symptôme de cette liste qui est presque toujours mécanique, et presque toujours urgent. Un roulement de ventilateur qui commence à chanter annonce son blocage, et un ventilateur bloqué, c'est un évaporateur qui prend en glace en quelques heures. Une pale qui frotte le givre fait un bruit régulier à chaque tour. Un compresseur qui cogne au démarrage, ou qui claque et s'arrête aussitôt, ne tiendra pas longtemps. Une tuyauterie qui vibre contre une paroi finit, elle, par percer — et une fuite de fluide frigorigène commence souvent là.</p>
<p><b>Ce que vous pouvez vérifier :</b> d'où vient le bruit, et s'il change quand le groupe démarre ou s'arrête. C'est une information utile à nous donner au téléphone, elle oriente le dépannage avant même l'arrivée du technicien.</p>
<p><b>Ce qu'il ne faut pas faire :</b> attendre qu'il s'arrête. Un bruit de roulement qui cesse n'a presque jamais guéri.</p>

<h3>6. La porte ne joint plus</h3>
<p><b>Ce que vous observez :</b> la porte ferme mal, le joint est fendu ou écrasé, elle ne tient plus seule, ou il y a de la condensation sur son pourtour.</p>
<p><b>Ce que ça veut dire :</b> c'est la réparation la moins chère de cette liste et la plus négligée. Un joint écrasé, des charnières descendues, un ferme-porte déréglé, un seuil chauffant hors service : dans tous les cas, de l'air humide entre en permanence. L'humidité va se déposer en givre sur l'évaporateur, le dégivrage va devoir travailler plus, les températures vont monter, et le groupe ne va plus s'arrêter. Autrement dit : le symptôme n° 6 fabrique le n° 2, qui fabrique le n° 1, qui fabrique le n° 3. La moitié des dérives que nous corrigeons commencent par une porte.</p>
<p><b>Ce que vous pouvez vérifier :</b> le test de la feuille de papier. Coincez une feuille dans la porte fermée et tirez : si elle glisse sans résistance, le joint ne porte pas à cet endroit. Faites-le en six ou huit points sur tout le tour, pas seulement à la poignée. Regardez aussi si la porte frotte sur son seuil, signe que les charnières ont travaillé.</p>
<p><b>Ce qui relève du frigoriste, ou plutôt de l'installateur :</b> le remplacement du joint, le réglage de la charnière et du ferme-porte, la remise en service du seuil chauffant. Rien de tout cela ne touche au circuit, et tout cela se planifie — ce n'est pas un dépannage, c'est de l'entretien.</p>

<h2>Il ne « manque » jamais de gaz</h2>
<p>C'est la phrase que nous entendons le plus souvent, et c'est celle qui coûte le plus cher aux exploitants : « il doit manquer du gaz ».</p>
<p>Un circuit frigorifique est fermé et étanche. Le fluide n'est pas un consommable : il ne s'use pas, ne se consomme pas et ne disparaît pas à l'usage. <b>S'il en manque, c'est qu'il est parti quelque part.</b> Faire remettre du fluide sans chercher la fuite, c'est payer deux fois la même chose, en sachant qu'il faudra la payer une troisième — et c'est laisser l'installation retomber en dérive dans les semaines qui suivent.</p>
<p>Ce n'est pas seulement un mauvais calcul, c'est contraire à la réglementation. Le <b>règlement (UE) 2024/573 du 7 février 2024</b>, qui a remplacé le règlement (UE) n° 517/2014, impose à l'exploitant de faire réparer une fuite détectée <b>« sans retard injustifié »</b>. Et son article 4 prévoit un point que nous n'avons jamais vu réclamé par un exploitant : lorsque l'équipement est soumis au contrôle d'étanchéité, la réparation doit être suivie d'un <b>contrôle de vérification par une personne certifiée, pas avant 24 heures de fonctionnement et au plus tard un mois après</b>. C'est ce second passage qui prouve que la fuite a réellement été colmatée.</p>
<p>Quant au contrôle d'étanchéité périodique, son article 5 le réserve aux équipements qui contiennent <b>5 tonnes équivalent CO₂ ou plus</b> de gaz à effet de serre fluorés, avec une périodicité qui dépend de la charge : au moins tous les douze mois en dessous de 50 tonnes équivalent CO₂, tous les six mois de 50 à moins de 500, tous les trois mois au-delà — intervalles doublés si un système de détection des fuites est installé. Les équipements étiquetés comme hermétiquement scellés en sont dispensés tant qu'ils contiennent moins de 10 tonnes équivalent CO₂.</p>
<p>Notez bien l'unité : ce seuil s'exprime en équivalent CO₂, pas en kilos. Pour une même charge en kilogrammes, un fluide à fort pouvoir de réchauffement fait franchir le seuil, un autre non. C'est la plaque signalétique de l'appareil et votre dossier d'intervention qui donnent la charge réelle, et c'est au frigoriste de faire le calcul.</p>
<p>Et voici la conséquence qu'il faut avoir en tête, parce qu'elle explique tout le reste de cet article : <b>la plupart des chambres froides de restaurant sont sous le seuil des 5 tonnes équivalent CO₂.</b> Aucun contrôle périodique n'y est donc obligatoire. Personne n'est tenu d'aller voir. C'est précisément pour cette raison que la dérive y passe inaperçue pendant des mois, et c'est le meilleur argument pour une visite d'entretien volontaire. Nous détaillons les seuils et les obligations déclaratives dans notre article sur le <a href="/conseils/controle-etancheite-f-gas-cuisine-professionnelle">contrôle d'étanchéité</a>.</p>

<h2>Ce que vous pouvez faire, et où s'arrête la limite</h2>
<p>Sans outillage, sans risque et sans nous appeler, vous pouvez : nettoyer le condenseur et dégager ses entrées d'air, faire le test de la feuille de papier sur le joint, vider et rincer le bac à condensats et vérifier que son tuyau n'est ni pincé ni bouché, relever le maximum journalier au lieu du matin seul, vérifier le nombre de dégivrages programmés, et cesser de rentrer des denrées chaudes.</p>
<p>Vous ne pouvez pas ouvrir le circuit frigorifique, et ce n'est pas une précaution commerciale de notre part. Toute intervention sur le circuit — installation, entretien, réparation, démantèlement — est réservée à des entreprises et à des personnes certifiées, en application de l'article 10 du même règlement (UE) 2024/573. En France, cela prend la forme d'une attestation de capacité pour l'entreprise et d'une attestation d'aptitude pour le technicien, et nous les détenons.</p>
<p>Un dernier point, purement documentaire, et c'est celui qui vous protège : l'article 7 du règlement impose, pour les équipements soumis au contrôle d'étanchéité, de tenir un registre <b>par équipement</b>. Il doit mentionner le type et la quantité de fluide, toute quantité ajoutée avec sa date, les quantités récupérées, l'entreprise qui est intervenue <b>avec son numéro de certificat</b> et la personne qui a réalisé l'opération, ainsi que les dates et résultats des contrôles d'étanchéité et des réparations. Ces registres se conservent <b>au moins cinq ans</b>, et l'entreprise qui intervient en garde une copie aussi longtemps. Si la fiche que votre prestataire vous laisse ne porte pas ces mentions, elle ne vous servira à rien le jour où on vous la demandera.</p>

<h2>Les températures que vous avez à tenir</h2>
<p>Le <b>règlement (CE) n° 852/2004</b> ne donne aucun chiffre. Son annexe II, chapitre IX, point 5 se contente de poser que les denrées susceptibles de permettre la prolifération de micro-organismes pathogènes ne doivent pas être conservées à des températures présentant un risque pour la santé, et que <b>la chaîne du froid ne doit pas être interrompue</b> — en admettant de courtes périodes hors contrôle de température pour des raisons pratiques, à condition qu'elles ne présentent pas de risque. Le point 6 ajoute que ce qui doit être conservé au froid doit y être ramené aussitôt que possible. C'est une obligation de résultat, pas une consigne de thermostat.</p>
<p>Les chiffres, eux, sont dans l'<b>arrêté du 21 décembre 2009</b>, à son annexe I, au stade de la remise directe et de la restauration collective :</p>
<ul>
<li><b>+2 °C</b> — viandes hachées et viandes séparées mécaniquement, produits de la pêche frais et décongelés non transformés, crustacés et mollusques cuits réfrigérés ;</li>
<li><b>+3 °C</b> — abats d'ongulés domestiques et de gibier, et préparations culinaires élaborées à l'avance ;</li>
<li><b>+4 °C</b> — préparations de viandes, volailles, lagomorphes, ratites et petit gibier, morceaux de découpe d'ongulés, ovoproduits hors UHT, lait cru destiné à la consommation en l'état, et autres denrées très périssables ;</li>
<li><b>+7 °C</b> — carcasses entières et pièces de gros d'ongulés et de gibier ongulé ;</li>
<li><b>+8 °C</b> — autres denrées périssables ;</li>
<li><b>−12 °C</b> — denrées congelées autres que celles visées ci-dessous ;</li>
<li><b>−18 °C</b> — glaces et crèmes glacées, viandes hachées et préparations de viandes congelées, produits de la pêche congelés.</li>
</ul>
<p>Pour une partie des denrées — lait pasteurisé, fromages affinés, et plus généralement les produits préemballés — c'est la température fixée sous la responsabilité du fabricant ou du conditionneur qui fait foi. Elle est sur l'étiquette, et c'est elle qui sera comparée à votre relevé.</p>
<p>La conséquence pratique est celle qui décide du réglage de votre chambre, et presque personne ne la formule : <b>c'est le produit le plus exigeant qui fixe la consigne.</b> Une chambre qui contient à la fois des légumes et des préparations culinaires élaborées à l'avance doit tenir +3 °C, pas +8 °C. Et une installation qui a été dimensionnée et réglée pour une chambre de légumes ne tiendra pas +3 °C sous charge, même neuve. C'est une question de conception autant que d'entretien, et c'est pour cela qu'une dérive d'un ou deux degrés n'a pas la même gravité selon ce qu'il y a dans la chambre.</p>

<h2>Quand nous appeler, et ce que nous regardons</h2>
<p>Un bruit nouveau, de l'eau près d'une alimentation électrique, une température qui ne redescend plus : ce sont des appels du jour même. Une porte qui ferme mal, un condenseur encrassé, un maximum journalier qui monte doucement : ce sont des visites qui se planifient, et c'est le bon moment, parce que la réparation est encore une réparation.</p>
<p>Quand nous intervenons, nous ne nous contentons pas de faire redescendre la température : nous relevons les pressions, le temps de fonctionnement réel sur un cycle complet, l'état du condenseur et de l'évaporateur, la tenue du joint et le fonctionnement du dégivrage, et nous cherchons la fuite s'il en manque. C'est la différence entre un <a href="/services/depannage-sav-cuisine-professionnelle">dépannage</a> et un diagnostic de <a href="/services/froid-professionnel">froid professionnel</a>.</p>
<p>Sur les parcs que nous suivons en <a href="/services/contrat-entretien-cuisine-professionnelle">contrat d'entretien</a>, c'est ce relevé régulier qui attrape les dérives avant qu'elles ne deviennent des remplacements. Et pour gagner du temps le jour de la panne, nos machines portent une étiquette : <a href="/qr">scannez-la</a>, elle nous dit de quel appareil il s'agit avant même que nous décrochions.</p>
<p>En été, les causes se concentrent et les dérives s'accélèrent — nous avons consacré un article séparé aux <a href="/conseils/eviter-panne-chambre-froide-ete">pannes de chambre froide en période de chaleur</a>. Nous intervenons sur toutes marques, y compris celles que nous n'avons pas vendues, à <a href="/zone-intervention/arles">Arles</a>, à <a href="/zone-intervention/istres-miramas">Istres et Miramas</a> et dans tout le pays d'Arles depuis Saint-Martin-de-Crau.</p>
`,
    faq: [
      {
        q: "Ma chambre froide affiche la bonne température, mais mes produits se conservent moins bien. Est-ce possible ?",
        r: `<p>Oui, et c'est fréquent. L'afficheur donne la température de l'air à l'endroit où se trouve la sonde de régulation, souvent dans le flux de l'évaporateur, c'est-à-dire au point le plus froid. La température au cœur d'un produit, au fond de la chambre ou en hauteur, peut être plusieurs degrés au-dessus. Ajoutez-y le fait que le relevé est pris le matin, au meilleur moment de la journée. Le test utile est de relever le maximum journalier mémorisé par la régulation, et de comparer avec un thermomètre posé dans la zone la plus éloignée de l'évaporateur.</p>`,
      },
      {
        q: "Puis-je faire remettre du fluide frigorigène sans chercher la fuite ?",
        r: `<p>Non, et ce n'est pas qu'une question de bonne pratique. Un circuit frigorifique est étanche par conception : le fluide ne se consomme pas, donc s'il en manque, il y a une fuite. Le règlement (UE) 2024/573 du 7 février 2024 impose de faire réparer une fuite détectée sans retard injustifié, et, pour les équipements soumis au contrôle d'étanchéité, de faire vérifier la réparation par une personne certifiée entre 24 heures de fonctionnement et un mois après l'intervention. Une recharge seule vous ramènera au même point en quelques semaines, et coûtera le prix du fluide à chaque fois.</p>`,
      },
      {
        q: "Faut-il dégivrer manuellement une chambre froide ?",
        r: `<p>Non en fonctionnement normal : le dégivrage est automatique, et son nombre de cycles par jour se règle. En revanche, un dégivrage complet volontaire, chambre vidée, une à deux fois par an, permet de voir ce que le givre cache — l'état de l'évaporateur, du bac, de l'écoulement et du joint. Si vous devez dégivrer à la main pour que la chambre tienne sa température, ce n'est plus de l'entretien : c'est le symptôme n° 2 de cet article, et il faut en chercher la cause.</p>`,
      },
      {
        q: "À quelle fréquence faut-il faire contrôler une chambre froide ?",
        r: `<p>Il n'existe pas de fréquence réglementaire générale pour les petites installations : le contrôle d'étanchéité périodique du règlement (UE) 2024/573 ne s'impose qu'à partir de 5 tonnes équivalent CO₂ de charge, seuil que la plupart des chambres froides de restaurant ne franchissent pas. C'est exactement pourquoi il faut y aller volontairement. En pratique, le nettoyage du condenseur dépend de l'empoussièrement de votre cuisine — tous les trois mois dans une cuisine grasse, deux fois par an ailleurs — et une visite complète une à deux fois par an suffit à attraper les dérives, à condition de relever les temps de fonctionnement et pas seulement la température affichée.</p>`,
      },
    ],
  },
];
