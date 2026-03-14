import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Lock, X } from 'lucide-react';
import ReactCountryFlag from 'react-country-flag';
import { Link } from 'react-router-dom';
import footballSvg from '../../assets/sports/football.svg';

/* ─── Types ─────────────────────────────────────────────── */
interface Competition {
    name: string;
    countryCode?: string;
    customIcon?: React.ReactNode;
    path?: string;
}

interface League {
    name: string;
    path: string;
}

interface Country {
    name: string;
    countryCode: string;
    leagues: League[];
}

interface Sport {
    id: string;
    name: string;
    sportSvg: string;
    topCompetitions: Competition[];
    countries: Country[];
}

/* ─── Helpers ────────────────────────────────────────────── */
const FlagIcon = ({ code, size = 20 }: { code: string; size?: number }) => (
    <ReactCountryFlag
        countryCode={code}
        svg
        style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover' }}
    />
);

/* ─── Data ───────────────────────────────────────────────── */
const footballCountries: Country[] = [
    // A
    {
        name: 'Afghanistan',
        countryCode: 'AF',
        leagues: [
            { name: 'Afghan Premier League', path: '/football/afghanistan/premier-league' },
            { name: 'Kabul Premier League', path: '/football/afghanistan/kabul-premier' },
        ]
    },
    {
        name: 'Afrique du Sud',
        countryCode: 'ZA',
        leagues: [
            { name: 'Premier Soccer League', path: '/football/afrique-du-sud/psl' },
            { name: 'National First Division', path: '/football/afrique-du-sud/nfd' },
            { name: "Coupe d'Afrique du Sud", path: '/football/afrique-du-sud/coupe' },
            { name: 'MTN 8', path: '/football/afrique-du-sud/mtn8' },
        ]
    },
    {
        name: 'Albanie',
        countryCode: 'AL',
        leagues: [
            { name: 'Kategoria Superiore', path: '/football/albanie/superiore' },
            { name: 'Kategoria e Parë', path: '/football/albanie/kategoria-pare' },
            { name: "Coupe d'Albanie", path: '/football/albanie/coupe' },
            { name: "Supercoupe d'Albanie", path: '/football/albanie/supercoupe' },
        ]
    },
    {
        name: 'Algérie',
        countryCode: 'DZ',
        leagues: [
            { name: 'Ligue 1 Pro', path: '/football/algerie/ligue1' },
            { name: 'Ligue 2', path: '/football/algerie/ligue2' },
            { name: "Coupe d'Algérie", path: '/football/algerie/coupe' },
            { name: "Supercoupe d'Algérie", path: '/football/algerie/supercoupe' },
        ]
    },
    {
        name: 'Allemagne',
        countryCode: 'DE',
        leagues: [
            { name: 'Bundesliga', path: '/football/allemagne/bundesliga' },
            { name: '2. Bundesliga', path: '/football/allemagne/2-bundesliga' },
            { name: '3. Liga', path: '/football/allemagne/3-liga' },
            { name: 'DFB Pokal', path: '/football/allemagne/dfb-pokal' },
            { name: 'DFL Supercup', path: '/football/allemagne/supercup' },
            { name: 'Regionalliga', path: '/football/allemagne/regionalliga' },
        ]
    },
    {
        name: 'Andorre',
        countryCode: 'AD',
        leagues: [
            { name: 'Primera Divisió', path: '/football/andorre/primera' },
            { name: 'Segona Divisió', path: '/football/andorre/segona' },
            { name: 'Copa Constitució', path: '/football/andorre/copa' },
            { name: 'Supercopa Andorrana', path: '/football/andorre/supercopa' },
        ]
    },
    {
        name: 'Angleterre',
        countryCode: 'GB-ENG',
        leagues: [
            { name: 'Premier League', path: '/football/angleterre/premier-league' },
            { name: 'Championship', path: '/football/angleterre/championship' },
            { name: 'League One', path: '/football/angleterre/league-one' },
            { name: 'League Two', path: '/football/angleterre/league-two' },
            { name: 'National League', path: '/football/angleterre/national-league' },
            { name: 'FA Cup', path: '/football/angleterre/fa-cup' },
            { name: 'Carabao Cup', path: '/football/angleterre/carabao-cup' },
            { name: 'EFL Trophy', path: '/football/angleterre/efl-trophy' },
            { name: 'FA Community Shield', path: '/football/angleterre/community-shield' },
        ]
    },
    {
        name: 'Angola',
        countryCode: 'AO',
        leagues: [
            { name: 'Girabola', path: '/football/angola/girabola' },
            { name: 'Gira Angola', path: '/football/angola/gira-angola' },
            { name: 'Taça de Angola', path: '/football/angola/taca' },
            { name: 'Supertaça de Angola', path: '/football/angola/supertaca' },
        ]
    },
    {
        name: 'Antigua-et-Barbuda',
        countryCode: 'AG',
        leagues: [
            { name: 'Antigua Premier Division', path: '/football/antigua/premier' },
            { name: 'Antigua First Division', path: '/football/antigua/first' },
            { name: 'FA Cup', path: '/football/antigua/fa-cup' },
        ]
    },
    {
        name: 'Arabie Saoudite',
        countryCode: 'SA',
        leagues: [
            { name: 'Saudi Pro League', path: '/football/arabie-saoudite/pro-league' },
            { name: 'First Division League', path: '/football/arabie-saoudite/first-division' },
            { name: 'Kings Cup', path: '/football/arabie-saoudite/kings-cup' },
            { name: 'Super Cup', path: '/football/arabie-saoudite/super-cup' },
        ]
    },
    {
        name: 'Argentine',
        countryCode: 'AR',
        leagues: [
            { name: 'Primera División', path: '/football/argentine/primera' },
            { name: 'Primera Nacional', path: '/football/argentine/primera-nacional' },
            { name: 'Primera B Metropolitana', path: '/football/argentine/primera-b' },
            { name: 'Torneo Federal A', path: '/football/argentine/federal-a' },
            { name: 'Copa Argentina', path: '/football/argentine/copa' },
            { name: 'Copa de la Liga', path: '/football/argentine/copa-liga' },
            { name: 'Supercopa Argentina', path: '/football/argentine/supercopa' },
        ]
    },
    {
        name: 'Arménie',
        countryCode: 'AM',
        leagues: [
            { name: 'Premier League', path: '/football/armenie/premier' },
            { name: 'First League', path: '/football/armenie/first' },
            { name: "Coupe d'Arménie", path: '/football/armenie/coupe' },
            { name: "Supercoupe d'Arménie", path: '/football/armenie/supercoupe' },
        ]
    },
    {
        name: 'Australie',
        countryCode: 'AU',
        leagues: [
            { name: 'A-League Men', path: '/football/australie/a-league' },
            { name: 'A-League Women', path: '/football/australie/a-league-women' },
            { name: 'National Premier Leagues', path: '/football/australie/npl' },
            { name: 'Australia Cup', path: '/football/australie/cup' },
        ]
    },
    {
        name: 'Autriche',
        countryCode: 'AT',
        leagues: [
            { name: 'Bundesliga', path: '/football/autriche/bundesliga' },
            { name: '2. Liga', path: '/football/autriche/2-liga' },
            { name: 'Regionalliga', path: '/football/autriche/regionalliga' },
            { name: 'ÖFB Cup', path: '/football/autriche/ofb-cup' },
        ]
    },
    {
        name: 'Azerbaïdjan',
        countryCode: 'AZ',
        leagues: [
            { name: 'Premyer Liqa', path: '/football/azerbaidjan/premyer' },
            { name: 'Birinci Divizionu', path: '/football/azerbaidjan/birinci' },
            { name: "Coupe d'Azerbaïdjan", path: '/football/azerbaidjan/coupe' },
        ]
    },

    // B
    {
        name: 'Bahamas',
        countryCode: 'BS',
        leagues: [
            { name: 'BFA Senior League', path: '/football/bahamas/senior' },
            { name: 'Grand Bahama League', path: '/football/bahamas/grand-bahama' },
            { name: 'New Providence League', path: '/football/bahamas/new-providence' },
        ]
    },
    {
        name: 'Bahreïn',
        countryCode: 'BH',
        leagues: [
            { name: 'Premier League', path: '/football/bahrein/premier' },
            { name: 'Second Division', path: '/football/bahrein/second' },
            { name: 'Kings Cup', path: '/football/bahrein/kings-cup' },
            { name: 'Super Cup', path: '/football/bahrein/super-cup' },
        ]
    },
    {
        name: 'Bangladesh',
        countryCode: 'BD',
        leagues: [
            { name: 'Premier League', path: '/football/bangladesh/premier' },
            { name: 'Championship League', path: '/football/bangladesh/championship' },
            { name: 'Federation Cup', path: '/football/bangladesh/federation-cup' },
            { name: 'Independence Cup', path: '/football/bangladesh/independence' },
        ]
    },
    {
        name: 'Barbade',
        countryCode: 'BB',
        leagues: [
            { name: 'Premier League', path: '/football/barbade/premier' },
            { name: 'First Division', path: '/football/barbade/first' },
            { name: 'FA Cup', path: '/football/barbade/fa-cup' },
        ]
    },
    {
        name: 'Belgique',
        countryCode: 'BE',
        leagues: [
            { name: 'Jupiler Pro League', path: '/football/belgique/jupiler' },
            { name: 'Challenger Pro League', path: '/football/belgique/challenger' },
            { name: 'Nationale 1', path: '/football/belgique/nationale1' },
            { name: 'Division 2', path: '/football/belgique/division2' },
            { name: 'Coupe de Belgique', path: '/football/belgique/coupe' },
            { name: 'Supercoupe de Belgique', path: '/football/belgique/supercoupe' },
        ]
    },
    {
        name: 'Belize',
        countryCode: 'BZ',
        leagues: [
            { name: 'Premier League', path: '/football/belize/premier' },
            { name: 'Super League', path: '/football/belize/super' },
            { name: 'Interdistrict Championship', path: '/football/belize/interdistrict' },
        ]
    },
    {
        name: 'Bénin',
        countryCode: 'BJ',
        leagues: [
            { name: 'Ligue 1', path: '/football/benin/ligue1' },
            { name: 'Ligue 2', path: '/football/benin/ligue2' },
            { name: 'Coupe du Bénin', path: '/football/benin/coupe' },
            { name: 'Super Coupe', path: '/football/benin/super-coupe' },
        ]
    },
    {
        name: 'Bermudes',
        countryCode: 'BM',
        leagues: [
            { name: 'Premier Division', path: '/football/bermudes/premier' },
            { name: 'First Division', path: '/football/bermudes/first' },
            { name: 'FA Cup', path: '/football/bermudes/fa-cup' },
        ]
    },
    {
        name: 'Bhoutan',
        countryCode: 'BT',
        leagues: [
            { name: 'Bhutan Premier League', path: '/football/bhoutan/premier' },
            { name: 'Bhutan Super League', path: '/football/bhoutan/super' },
            { name: 'Jigme Dorji Cup', path: '/football/bhoutan/jigme-cup' },
        ]
    },
    {
        name: 'Biélorussie',
        countryCode: 'BY',
        leagues: [
            { name: 'Vysheyshaya Liga', path: '/football/bielorussie/vysheyshaya' },
            { name: 'Pervaya Liga', path: '/football/bielorussie/pervaya' },
            { name: 'Coupe de Biélorussie', path: '/football/bielorussie/coupe' },
            { name: 'Supercoupe de Biélorussie', path: '/football/bielorussie/supercoupe' },
        ]
    },
    {
        name: 'Birmanie',
        countryCode: 'MM',
        leagues: [
            { name: 'Myanmar National League', path: '/football/birmanie/mnl' },
            { name: 'MN-2', path: '/football/birmanie/mn2' },
            { name: 'General Aung San Cup', path: '/football/birmanie/aung-san-cup' },
        ]
    },
    {
        name: 'Bolivie',
        countryCode: 'BO',
        leagues: [
            { name: 'División Profesional', path: '/football/bolivie/profesional' },
            { name: 'Copa Simón Bolívar', path: '/football/bolivie/simon-bolivar' },
            { name: 'Copa Bolivia', path: '/football/bolivie/copa' },
            { name: 'Supercopa Bolivia', path: '/football/bolivie/supercopa' },
        ]
    },
    {
        name: 'Bosnie-Herzégovine',
        countryCode: 'BA',
        leagues: [
            { name: 'Premijer Liga', path: '/football/bosnie/premijer' },
            { name: 'Prva Liga FBiH', path: '/football/bosnie/prva-fbih' },
            { name: 'Prva Liga RS', path: '/football/bosnie/prva-rs' },
            { name: 'Coupe de Bosnie', path: '/football/bosnie/coupe' },
        ]
    },
    {
        name: 'Botswana',
        countryCode: 'BW',
        leagues: [
            { name: 'Botswana Premier League', path: '/football/botswana/premier' },
            { name: 'First Division', path: '/football/botswana/first' },
            { name: 'FA Challenge Cup', path: '/football/botswana/fa-cup' },
        ]
    },
    {
        name: 'Brésil',
        countryCode: 'BR',
        leagues: [
            { name: 'Brasileirão Série A', path: '/football/bresil/serie-a' },
            { name: 'Brasileirão Série B', path: '/football/bresil/serie-b' },
            { name: 'Brasileirão Série C', path: '/football/bresil/serie-c' },
            { name: 'Brasileirão Série D', path: '/football/bresil/serie-d' },
            { name: 'Copa do Brasil', path: '/football/bresil/copa-brasil' },
            { name: 'Supercopa do Brasil', path: '/football/bresil/supercopa' },
            { name: 'Campeonatos Estaduais', path: '/football/bresil/etaduais' },
        ]
    },
    {
        name: 'Brunei',
        countryCode: 'BN',
        leagues: [
            { name: 'Brunei Super League', path: '/football/brunei/super' },
            { name: 'Brunei Premier League', path: '/football/brunei/premier' },
            { name: 'FA Cup', path: '/football/brunei/fa-cup' },
            { name: 'Super Cup', path: '/football/brunei/super-cup' },
        ]
    },
    {
        name: 'Bulgarie',
        countryCode: 'BG',
        leagues: [
            { name: 'Parva Liga', path: '/football/bulgarie/parva' },
            { name: 'Vtora Liga', path: '/football/bulgarie/vtora' },
            { name: 'Treta Liga', path: '/football/bulgarie/treta' },
            { name: 'Coupe de Bulgarie', path: '/football/bulgarie/coupe' },
            { name: 'Supercoupe de Bulgarie', path: '/football/bulgarie/supercoupe' },
        ]
    },
    {
        name: 'Burkina Faso',
        countryCode: 'BF',
        leagues: [
            { name: 'Première Division', path: '/football/burkina/premiere' },
            { name: 'Deuxième Division', path: '/football/burkina/deuxieme' },
            { name: 'Coupe du Faso', path: '/football/burkina/coupe' },
            { name: 'Super Coupe', path: '/football/burkina/super-coupe' },
        ]
    },
    {
        name: 'Burundi',
        countryCode: 'BI',
        leagues: [
            { name: 'Ligue A', path: '/football/burundi/ligue-a' },
            { name: 'Ligue B', path: '/football/burundi/ligue-b' },
            { name: 'Coupe du Burundi', path: '/football/burundi/coupe' },
            { name: 'Super Coupe', path: '/football/burundi/super-coupe' },
        ]
    },

    // C
    {
        name: 'Cambodge',
        countryCode: 'KH',
        leagues: [
            { name: 'Cambodian Premier League', path: '/football/cambodge/premier' },
            { name: 'Cambodian Second League', path: '/football/cambodge/second' },
            { name: 'Hun Sen Cup', path: '/football/cambodge/hun-sen-cup' },
            { name: 'Super Cup', path: '/football/cambodge/super-cup' },
        ]
    },
    {
        name: 'Cameroun',
        countryCode: 'CM',
        leagues: [
            { name: 'Elite One', path: '/football/cameroun/elite-one' },
            { name: 'Elite Two', path: '/football/cameroun/elite-two' },
            { name: 'Coupe du Cameroun', path: '/football/cameroun/coupe' },
            { name: 'Super Coupe', path: '/football/cameroun/super-coupe' },
        ]
    },
    {
        name: 'Canada',
        countryCode: 'CA',
        leagues: [
            { name: 'Canadian Premier League', path: '/football/canada/cpl' },
            { name: 'League1 Ontario', path: '/football/canada/league1-ontario' },
            { name: 'Première Ligue de Soccer du Québec', path: '/football/canada/plsq' },
            { name: 'Canadian Championship', path: '/football/canada/championship' },
        ]
    },
    {
        name: 'Cap-Vert',
        countryCode: 'CV',
        leagues: [
            { name: 'Campeonato Nacional', path: '/football/cap-vert/nacional' },
            { name: 'Championnats régionaux', path: '/football/cap-vert/regionaux' },
            { name: 'Taça de Cabo Verde', path: '/football/cap-vert/taca' },
            { name: 'Super Taça', path: '/football/cap-vert/super-taca' },
        ]
    },
    {
        name: 'Chili',
        countryCode: 'CL',
        leagues: [
            { name: 'Primera División', path: '/football/chili/primera' },
            { name: 'Primera B', path: '/football/chili/primera-b' },
            { name: 'Segunda División', path: '/football/chili/segunda' },
            { name: 'Copa Chile', path: '/football/chili/copa' },
            { name: 'Supercopa de Chile', path: '/football/chili/supercopa' },
        ]
    },
    {
        name: 'Chine',
        countryCode: 'CN',
        leagues: [
            { name: 'Chinese Super League', path: '/football/chine/super' },
            { name: 'China League One', path: '/football/chine/league-one' },
            { name: 'China League Two', path: '/football/chine/league-two' },
            { name: 'FA Cup', path: '/football/chine/fa-cup' },
            { name: 'Super Cup', path: '/football/chine/super-cup' },
        ]
    },
    {
        name: 'Chypre',
        countryCode: 'CY',
        leagues: [
            { name: 'Cyta Championship', path: '/football/chypre/cyta' },
            { name: 'Second Division', path: '/football/chypre/second' },
            { name: 'Third Division', path: '/football/chypre/third' },
            { name: 'Coupe de Chypre', path: '/football/chypre/coupe' },
            { name: 'Super Coupe', path: '/football/chypre/super-coupe' },
        ]
    },
    {
        name: 'Colombie',
        countryCode: 'CO',
        leagues: [
            { name: 'Liga BetPlay', path: '/football/colombie/liga' },
            { name: 'Torneo BetPlay', path: '/football/colombie/torneo' },
            { name: 'Primera B', path: '/football/colombie/primera-b' },
            { name: 'Copa Colombia', path: '/football/colombie/copa' },
            { name: 'Superliga Colombiana', path: '/football/colombie/superliga' },
        ]
    },
    {
        name: 'Comores',
        countryCode: 'KM',
        leagues: [
            { name: 'Première Division', path: '/football/comores/premiere' },
            { name: 'Deuxième Division', path: '/football/comores/deuxieme' },
            { name: 'Coupe des Comores', path: '/football/comores/coupe' },
            { name: 'Super Coupe', path: '/football/comores/super-coupe' },
        ]
    },
    {
        name: 'Congo',
        countryCode: 'CG',
        leagues: [
            { name: 'Ligue 1', path: '/football/congo/ligue1' },
            { name: 'Ligue 2', path: '/football/congo/ligue2' },
            { name: 'Coupe du Congo', path: '/football/congo/coupe' },
        ]
    },
    {
        name: 'Corée du Sud',
        countryCode: 'KR',
        leagues: [
            { name: 'K League 1', path: '/football/coree/k-league1' },
            { name: 'K League 2', path: '/football/coree/k-league2' },
            { name: 'K3 League', path: '/football/coree/k3' },
            { name: 'K4 League', path: '/football/coree/k4' },
            { name: 'FA Cup', path: '/football/coree/fa-cup' },
        ]
    },
    {
        name: 'Corée du Nord',
        countryCode: 'KP',
        leagues: [
            { name: 'Premier League', path: '/football/coree-nord/premier' },
            { name: 'Coupe de Corée', path: '/football/coree-nord/coupe' },
        ]
    },
    {
        name: 'Costa Rica',
        countryCode: 'CR',
        leagues: [
            { name: 'Primera División', path: '/football/costa-rica/primera' },
            { name: 'Segunda División', path: '/football/costa-rica/segunda' },
            { name: 'Tercera División', path: '/football/costa-rica/tercera' },
            { name: 'Copa de Costa Rica', path: '/football/costa-rica/copa' },
            { name: 'Supercopa', path: '/football/costa-rica/supercopa' },
        ]
    },
    {
        name: "Côte d'Ivoire",
        countryCode: 'CI',
        leagues: [
            { name: 'Ligue 1', path: '/football/cote-ivoire/ligue1' },
            { name: 'Ligue 2', path: '/football/cote-ivoire/ligue2' },
            { name: "Coupe de Côte d'Ivoire", path: '/football/cote-ivoire/coupe' },
            { name: 'Super Coupe', path: '/football/cote-ivoire/super-coupe' },
        ]
    },
    {
        name: 'Croatie',
        countryCode: 'HR',
        leagues: [
            { name: 'HNL', path: '/football/croatie/hnl' },
            { name: 'Prva NL', path: '/football/croatie/prva-nl' },
            { name: 'Druga NL', path: '/football/croatie/druga-nl' },
            { name: 'Coupe de Croatie', path: '/football/croatie/coupe' },
            { name: 'Supercoupe', path: '/football/croatie/supercoupe' },
        ]
    },
    {
        name: 'Cuba',
        countryCode: 'CU',
        leagues: [
            { name: 'Campeonato Nacional', path: '/football/cuba/nacional' },
            { name: 'Torneo de Ascenso', path: '/football/cuba/ascenso' },
            { name: 'Copa Cuba', path: '/football/cuba/copa' },
        ]
    },

    // D
    {
        name: 'Danemark',
        countryCode: 'DK',
        leagues: [
            { name: 'Superliga', path: '/football/danemark/superliga' },
            { name: '1st Division', path: '/football/danemark/1st-division' },
            { name: '2nd Division', path: '/football/danemark/2nd-division' },
            { name: '3rd Division', path: '/football/danemark/3rd-division' },
            { name: 'DBU Pokalen', path: '/football/danemark/dbu-pokalen' },
        ]
    },
    {
        name: 'Djibouti',
        countryCode: 'DJ',
        leagues: [
            { name: 'Division 1', path: '/football/djibouti/division1' },
            { name: 'Division 2', path: '/football/djibouti/division2' },
            { name: 'Coupe de Djibouti', path: '/football/djibouti/coupe' },
            { name: 'Super Coupe', path: '/football/djibouti/super-coupe' },
        ]
    },
    {
        name: 'Dominique',
        countryCode: 'DM',
        leagues: [
            { name: 'Premier League', path: '/football/dominique/premier' },
            { name: 'First Division', path: '/football/dominique/first' },
            { name: 'FA Cup', path: '/football/dominique/fa-cup' },
        ]
    },

    // E
    {
        name: 'Écosse',
        countryCode: 'GB-SCT',
        leagues: [
            { name: 'Scottish Premiership', path: '/football/ecosse/premiership' },
            { name: 'Scottish Championship', path: '/football/ecosse/championship' },
            { name: 'Scottish League One', path: '/football/ecosse/league-one' },
            { name: 'Scottish League Two', path: '/football/ecosse/league-two' },
            { name: 'Highland League', path: '/football/ecosse/highland' },
            { name: 'Lowland League', path: '/football/ecosse/lowland' },
            { name: 'Scottish Cup', path: '/football/ecosse/scottish-cup' },
            { name: 'League Cup', path: '/football/ecosse/league-cup' },
        ]
    },
    {
        name: 'Égypte',
        countryCode: 'EG',
        leagues: [
            { name: 'Premier League', path: '/football/egypte/premier' },
            { name: 'Second Division', path: '/football/egypte/second' },
            { name: 'Third Division', path: '/football/egypte/third' },
            { name: 'Egypt Cup', path: '/football/egypte/egypt-cup' },
            { name: 'Super Cup', path: '/football/egypte/super-cup' },
        ]
    },
    {
        name: 'Émirats Arabes Unis',
        countryCode: 'AE',
        leagues: [
            { name: 'UAE Pro League', path: '/football/emirats/pro-league' },
            { name: 'UAE First Division', path: '/football/emirats/first' },
            { name: 'UAE Second Division', path: '/football/emirats/second' },
            { name: "President's Cup", path: '/football/emirats/president-cup' },
            { name: 'League Cup', path: '/football/emirats/league-cup' },
            { name: 'Super Cup', path: '/football/emirats/super-cup' },
        ]
    },
    {
        name: 'Équateur',
        countryCode: 'EC',
        leagues: [
            { name: 'Liga Pro', path: '/football/equateur/liga-pro' },
            { name: 'Liga Pro Serie B', path: '/football/equateur/serie-b' },
            { name: 'Segunda Categoría', path: '/football/equateur/segunda' },
            { name: 'Copa Ecuador', path: '/football/equateur/copa' },
            { name: 'Supercopa Ecuador', path: '/football/equateur/supercopa' },
        ]
    },
    {
        name: 'Érythrée',
        countryCode: 'ER',
        leagues: [
            { name: 'Eritrean Premier League', path: '/football/erythree/premier' },
            { name: 'Eritrean Second Division', path: '/football/erythree/second' },
        ]
    },
    {
        name: 'Espagne',
        countryCode: 'ES',
        leagues: [
            { name: 'LaLiga', path: '/football/espagne/laliga' },
            { name: 'LaLiga 2', path: '/football/espagne/laliga2' },
            { name: 'Primera Federación', path: '/football/espagne/primera-federacion' },
            { name: 'Segunda Federación', path: '/football/espagne/segunda-federacion' },
            { name: 'Tercera Federación', path: '/football/espagne/tercera-federacion' },
            { name: 'Copa del Rey', path: '/football/espagne/copa-rey' },
            { name: 'Supercopa de España', path: '/football/espagne/supercopa' },
        ]
    },
    {
        name: 'Estonie',
        countryCode: 'EE',
        leagues: [
            { name: 'Meistriliiga', path: '/football/estonie/meistriliiga' },
            { name: 'Esiliiga', path: '/football/estonie/esiliiga' },
            { name: 'Esiliiga B', path: '/football/estonie/esiliiga-b' },
            { name: "Coupe d'Estonie", path: '/football/estonie/coupe' },
            { name: 'Supercoupe', path: '/football/estonie/supercoupe' },
        ]
    },
    {
        name: 'Eswatini',
        countryCode: 'SZ',
        leagues: [
            { name: 'Premier League', path: '/football/eswatini/premier' },
            { name: 'First Division', path: '/football/eswatini/first' },
            { name: 'FA Cup', path: '/football/eswatini/fa-cup' },
        ]
    },
    {
        name: 'États-Unis',
        countryCode: 'US',
        leagues: [
            { name: 'MLS', path: '/football/usa/mls' },
            { name: 'USL Championship', path: '/football/usa/usl' },
            { name: 'USL League One', path: '/football/usa/usl1' },
            { name: 'MLS Next Pro', path: '/football/usa/mls-next' },
            { name: 'NISA', path: '/football/usa/nisa' },
            { name: 'US Open Cup', path: '/football/usa/open-cup' },
        ]
    },
    {
        name: 'Éthiopie',
        countryCode: 'ET',
        leagues: [
            { name: 'Premier League', path: '/football/ethiopie/premier' },
            { name: 'Higher League', path: '/football/ethiopie/higher' },
            { name: 'Ethiopian Cup', path: '/football/ethiopie/cup' },
            { name: 'Super Cup', path: '/football/ethiopie/super-cup' },
        ]
    },

    // F
    {
        name: 'Fidji',
        countryCode: 'FJ',
        leagues: [
            { name: 'Fiji Premier League', path: '/football/fidji/premier' },
            { name: 'Fiji Senior League', path: '/football/fidji/senior' },
            { name: 'Fiji FA Cup', path: '/football/fidji/fa-cup' },
            { name: 'Battle of the Giants', path: '/football/fidji/battle-giants' },
        ]
    },
    {
        name: 'Finlande',
        countryCode: 'FI',
        leagues: [
            { name: 'Veikkausliiga', path: '/football/finlande/veikkausliiga' },
            { name: 'Ykkönen', path: '/football/finlande/ykkonen' },
            { name: 'Kakkonen', path: '/football/finlande/kakkonen' },
            { name: 'Kolmonen', path: '/football/finlande/kolmonen' },
            { name: 'Coupe de Finlande', path: '/football/finlande/coupe' },
            { name: 'League Cup', path: '/football/finlande/league-cup' },
        ]
    },
    {
        name: 'France',
        countryCode: 'FR',
        leagues: [
            { name: "Ligue 1 McDonald's", path: '/football/france/ligue1' },
            { name: 'Ligue 2 BKT', path: '/football/france/ligue2' },
            { name: 'National', path: '/football/france/national' },
            { name: 'National 2', path: '/football/france/national2' },
            { name: 'National 3', path: '/football/france/national3' },
            { name: 'Coupe de France', path: '/football/france/coupe' },
            { name: 'Trophée des Champions', path: '/football/france/trophee' },
        ]
    },

    // G
    {
        name: 'Gabon',
        countryCode: 'GA',
        leagues: [
            { name: 'Championnat National', path: '/football/gabon/championnat' },
            { name: 'Deuxième Division', path: '/football/gabon/deuxieme' },
            { name: 'Coupe du Gabon', path: '/football/gabon/coupe' },
            { name: 'Supercoupe', path: '/football/gabon/supercoupe' },
        ]
    },
    {
        name: 'Gambie',
        countryCode: 'GM',
        leagues: [
            { name: 'GFA League First Division', path: '/football/gambie/first' },
            { name: 'GFA League Second Division', path: '/football/gambie/second' },
            { name: 'Gambian Cup', path: '/football/gambie/cup' },
        ]
    },
    {
        name: 'Géorgie',
        countryCode: 'GE',
        leagues: [
            { name: 'Erovnuli Liga', path: '/football/georgie/erovnuli' },
            { name: 'Erovnuli Liga 2', path: '/football/georgie/erovnuli2' },
            { name: 'Liga 3', path: '/football/georgie/liga3' },
            { name: 'Coupe de Géorgie', path: '/football/georgie/coupe' },
            { name: 'Supercoupe', path: '/football/georgie/supercoupe' },
        ]
    },
    {
        name: 'Ghana',
        countryCode: 'GH',
        leagues: [
            { name: 'Premier League', path: '/football/ghana/premier' },
            { name: 'Division One', path: '/football/ghana/division-one' },
            { name: 'Division Two', path: '/football/ghana/division-two' },
            { name: 'FA Cup', path: '/football/ghana/fa-cup' },
            { name: 'Super Cup', path: '/football/ghana/super-cup' },
        ]
    },
    {
        name: 'Grèce',
        countryCode: 'GR',
        leagues: [
            { name: 'Super League', path: '/football/grece/super-league' },
            { name: 'Super League 2', path: '/football/grece/super-league2' },
            { name: 'Gamma Ethniki', path: '/football/grece/gamma' },
            { name: 'Coupe de Grèce', path: '/football/grece/coupe' },
        ]
    },
    {
        name: 'Grenade',
        countryCode: 'GD',
        leagues: [
            { name: 'GFA Premier League', path: '/football/grenade/premier' },
            { name: 'GFA First Division', path: '/football/grenade/first' },
            { name: 'GFA Cup', path: '/football/grenade/cup' },
        ]
    },
    {
        name: 'Guatemala',
        countryCode: 'GT',
        leagues: [
            { name: 'Liga Nacional', path: '/football/guatemala/liga-nacional' },
            { name: 'Primera División', path: '/football/guatemala/primera' },
            { name: 'Segunda División', path: '/football/guatemala/segunda' },
            { name: 'Copa de Guatemala', path: '/football/guatemala/copa' },
        ]
    },
    {
        name: 'Guinée',
        countryCode: 'GN',
        leagues: [
            { name: 'Ligue 1', path: '/football/guinee/ligue1' },
            { name: 'Ligue 2', path: '/football/guinee/ligue2' },
            { name: 'Coupe Nationale', path: '/football/guinee/coupe' },
        ]
    },
    {
        name: 'Guinée-Bissau',
        countryCode: 'GW',
        leagues: [
            { name: 'Campeonato Nacional', path: '/football/guinee-bissau/nacional' },
            { name: 'Segunda Divisão', path: '/football/guinee-bissau/segunda' },
            { name: 'Taça Nacional', path: '/football/guinee-bissau/taca' },
        ]
    },
    {
        name: 'Guinée équatoriale',
        countryCode: 'GQ',
        leagues: [
            { name: 'Liga Nacional', path: '/football/guinee-equatoriale/liga' },
            { name: 'Segunda División', path: '/football/guinee-equatoriale/segunda' },
            { name: 'Copa de Guinea Ecuatorial', path: '/football/guinee-equatoriale/copa' },
        ]
    },
    {
        name: 'Guyana',
        countryCode: 'GY',
        leagues: [
            { name: 'GFF Elite League', path: '/football/guyana/elite' },
            { name: 'GFF Super League', path: '/football/guyana/super' },
            { name: 'GFF Cup', path: '/football/guyana/cup' },
        ]
    },

    // H
    {
        name: 'Haïti',
        countryCode: 'HT',
        leagues: [
            { name: 'Ligue Haïtienne', path: '/football/haiti/ligue' },
            { name: 'Deuxième Division', path: '/football/haiti/deuxieme' },
            { name: "Coupe d'Haïti", path: '/football/haiti/coupe' },
        ]
    },
    {
        name: 'Honduras',
        countryCode: 'HN',
        leagues: [
            { name: 'Liga Nacional', path: '/football/honduras/liga' },
            { name: 'Liga de Ascenso', path: '/football/honduras/ascenso' },
            { name: 'Copa de Honduras', path: '/football/honduras/copa' },
        ]
    },
    {
        name: 'Hong Kong',
        countryCode: 'HK',
        leagues: [
            { name: 'Premier League', path: '/football/hong-kong/premier' },
            { name: 'First Division', path: '/football/hong-kong/first' },
            { name: 'Second Division', path: '/football/hong-kong/second' },
            { name: 'Third Division', path: '/football/hong-kong/third' },
            { name: 'Senior Shield', path: '/football/hong-kong/senior-shield' },
            { name: 'FA Cup', path: '/football/hong-kong/fa-cup' },
        ]
    },
    {
        name: 'Hongrie',
        countryCode: 'HU',
        leagues: [
            { name: 'NB I', path: '/football/hongrie/nb1' },
            { name: 'NB II', path: '/football/hongrie/nb2' },
            { name: 'NB III', path: '/football/hongrie/nb3' },
            { name: 'Coupe de Hongrie', path: '/football/hongrie/coupe' },
            { name: 'Supercoupe', path: '/football/hongrie/supercoupe' },
        ]
    },

    // I
    {
        name: 'Îles Cook',
        countryCode: 'CK',
        leagues: [
            { name: 'Cook Islands Round Cup', path: '/football/iles-cook/round-cup' },
            { name: 'Cook Islands Cup', path: '/football/iles-cook/cup' },
        ]
    },
    {
        name: 'Îles Féroé',
        countryCode: 'FO',
        leagues: [
            { name: 'Betri Deildin', path: '/football/iles-feroe/betri' },
            { name: '1. Deild', path: '/football/iles-feroe/1-deild' },
            { name: '2. Deild', path: '/football/iles-feroe/2-deild' },
            { name: 'Coupe des Îles Féroé', path: '/football/iles-feroe/coupe' },
            { name: 'Supercoupe', path: '/football/iles-feroe/supercoupe' },
        ]
    },
    {
        name: 'Îles Salomon',
        countryCode: 'SB',
        leagues: [
            { name: 'Telekom S-League', path: '/football/iles-salomon/telekom' },
            { name: 'Solomon Islands Cup', path: '/football/iles-salomon/cup' },
        ]
    },
    {
        name: 'Inde',
        countryCode: 'IN',
        leagues: [
            { name: 'Indian Super League', path: '/football/inde/isl' },
            { name: 'I-League', path: '/football/inde/i-league' },
            { name: 'I-League 2', path: '/football/inde/i-league2' },
            { name: 'Durand Cup', path: '/football/inde/durand' },
            { name: 'Super Cup', path: '/football/inde/super-cup' },
        ]
    },
    {
        name: 'Indonésie',
        countryCode: 'ID',
        leagues: [
            { name: 'Liga 1', path: '/football/indonesie/liga1' },
            { name: 'Liga 2', path: '/football/indonesie/liga2' },
            { name: 'Liga 3', path: '/football/indonesie/liga3' },
            { name: 'Piala Indonesia', path: '/football/indonesie/piala' },
        ]
    },
    {
        name: 'Iran',
        countryCode: 'IR',
        leagues: [
            { name: 'Persian Gulf Pro League', path: '/football/iran/pro-league' },
            { name: 'Azadegan League', path: '/football/iran/azadegan' },
            { name: 'League 2', path: '/football/iran/league2' },
            { name: 'Hazfi Cup', path: '/football/iran/hazfi-cup' },
            { name: 'Super Cup', path: '/football/iran/super-cup' },
        ]
    },
    {
        name: 'Irak',
        countryCode: 'IQ',
        leagues: [
            { name: 'Iraq Stars League', path: '/football/irak/stars' },
            { name: 'Iraq First Division', path: '/football/irak/first' },
            { name: 'Iraq FA Cup', path: '/football/irak/fa-cup' },
        ]
    },
    {
        name: 'Irlande',
        countryCode: 'IE',
        leagues: [
            { name: 'Premier Division', path: '/football/irlande/premier' },
            { name: 'First Division', path: '/football/irlande/first' },
            { name: 'FAI Cup', path: '/football/irlande/fai-cup' },
            { name: 'League of Ireland Cup', path: '/football/irlande/league-cup' },
            { name: "President's Cup", path: '/football/irlande/president-cup' },
        ]
    },
    {
        name: 'Irlande du Nord',
        countryCode: 'GB-NIR',
        leagues: [
            { name: 'NIFL Premiership', path: '/football/irlande-nord/premiership' },
            { name: 'NIFL Championship', path: '/football/irlande-nord/championship' },
            { name: 'NIFL Premier Intermediate', path: '/football/irlande-nord/intermediate' },
            { name: 'Irish Cup', path: '/football/irlande-nord/irish-cup' },
            { name: 'League Cup', path: '/football/irlande-nord/league-cup' },
        ]
    },
    {
        name: 'Islande',
        countryCode: 'IS',
        leagues: [
            { name: 'Besta deild', path: '/football/islande/besta' },
            { name: '1. deild', path: '/football/islande/1-deild' },
            { name: '2. deild', path: '/football/islande/2-deild' },
            { name: '3. deild', path: '/football/islande/3-deild' },
            { name: "Coupe d'Islande", path: '/football/islande/coupe' },
            { name: 'League Cup', path: '/football/islande/league-cup' },
            { name: 'Supercoupe', path: '/football/islande/supercoupe' },
        ]
    },
    {
        name: 'Israël',
        countryCode: 'IL',
        leagues: [
            { name: "Ligat Ha'Al", path: '/football/israel/ligat-haal' },
            { name: 'Liga Leumit', path: '/football/israel/leumit' },
            { name: 'Liga Alef', path: '/football/israel/alef' },
            { name: 'Liga Bet', path: '/football/israel/bet' },
            { name: 'State Cup', path: '/football/israel/state-cup' },
            { name: 'Toto Cup', path: '/football/israel/toto-cup' },
            { name: 'Super Cup', path: '/football/israel/super-cup' },
        ]
    },
    {
        name: 'Italie',
        countryCode: 'IT',
        leagues: [
            { name: 'Serie A', path: '/football/italie/serie-a' },
            { name: 'Serie B', path: '/football/italie/serie-b' },
            { name: 'Serie C', path: '/football/italie/serie-c' },
            { name: 'Serie D', path: '/football/italie/serie-d' },
            { name: 'Coppa Italia', path: '/football/italie/coppa' },
            { name: 'Supercoppa Italiana', path: '/football/italie/supercoppa' },
        ]
    },

    // J
    {
        name: 'Jamaïque',
        countryCode: 'JM',
        leagues: [
            { name: 'Jamaica Premier League', path: '/football/jamaique/premier' },
            { name: 'Jamaica First Division', path: '/football/jamaique/first' },
            { name: 'Jamaica FA Cup', path: '/football/jamaique/fa-cup' },
        ]
    },
    {
        name: 'Japon',
        countryCode: 'JP',
        leagues: [
            { name: 'J1 League', path: '/football/japon/j1' },
            { name: 'J2 League', path: '/football/japon/j2' },
            { name: 'J3 League', path: '/football/japon/j3' },
            { name: 'Japan Football League', path: '/football/japon/jfl' },
            { name: "Emperor's Cup", path: '/football/japon/emperors-cup' },
            { name: 'J.League Cup', path: '/football/japon/jleague-cup' },
            { name: 'Super Cup', path: '/football/japon/super-cup' },
        ]
    },
    {
        name: 'Jordanie',
        countryCode: 'JO',
        leagues: [
            { name: 'Jordan Pro League', path: '/football/jordanie/pro' },
            { name: 'Jordan First Division', path: '/football/jordanie/first' },
            { name: 'Jordan Second Division', path: '/football/jordanie/second' },
            { name: 'Jordan FA Cup', path: '/football/jordanie/fa-cup' },
            { name: 'Jordan Shield Cup', path: '/football/jordanie/shield-cup' },
            { name: 'Super Cup', path: '/football/jordanie/super-cup' },
        ]
    },

    // K
    {
        name: 'Kazakhstan',
        countryCode: 'KZ',
        leagues: [
            { name: 'Premier League', path: '/football/kazakhstan/premier' },
            { name: 'First Division', path: '/football/kazakhstan/first' },
            { name: 'Second Division', path: '/football/kazakhstan/second' },
            { name: 'Coupe du Kazakhstan', path: '/football/kazakhstan/coupe' },
            { name: 'Supercoupe', path: '/football/kazakhstan/supercoupe' },
        ]
    },
    {
        name: 'Kenya',
        countryCode: 'KE',
        leagues: [
            { name: 'Kenyan Premier League', path: '/football/kenya/premier' },
            { name: 'National Super League', path: '/football/kenya/national' },
            { name: 'Division One', path: '/football/kenya/division-one' },
            { name: 'FA Cup', path: '/football/kenya/fa-cup' },
            { name: 'Super Cup', path: '/football/kenya/super-cup' },
        ]
    },
    {
        name: 'Kirghizistan',
        countryCode: 'KG',
        leagues: [
            { name: 'Kyrgyz Premier League', path: '/football/kirghizistan/premier' },
            { name: 'Kyrgyz First League', path: '/football/kirghizistan/first' },
            { name: 'Kyrgyzstan Cup', path: '/football/kirghizistan/coupe' },
        ]
    },
    {
        name: 'Kiribati',
        countryCode: 'KI',
        leagues: [
            { name: 'Kiribati National Championship', path: '/football/kiribati/championship' },
            { name: 'Kiribati Cup', path: '/football/kiribati/cup' },
        ]
    },
    {
        name: 'Kosovo',
        countryCode: 'XK',
        leagues: [
            { name: 'Superliga', path: '/football/kosovo/superliga' },
            { name: 'Liga e Parë', path: '/football/kosovo/liga-pare' },
            { name: 'Liga e Dytë', path: '/football/kosovo/liga-dyte' },
            { name: 'Coupe du Kosovo', path: '/football/kosovo/coupe' },
            { name: 'Supercoupe', path: '/football/kosovo/supercoupe' },
        ]
    },
    {
        name: 'Koweït',
        countryCode: 'KW',
        leagues: [
            { name: 'Kuwait Premier League', path: '/football/koweit/premier' },
            { name: 'Kuwait First Division', path: '/football/koweit/first' },
            { name: 'Kuwait Second Division', path: '/football/koweit/second' },
            { name: 'Kuwait Emir Cup', path: '/football/koweit/emir-cup' },
            { name: 'Kuwait Crown Prince Cup', path: '/football/koweit/crown-cup' },
            { name: 'Kuwait Super Cup', path: '/football/koweit/super-cup' },
        ]
    },

    // L
    {
        name: 'Laos',
        countryCode: 'LA',
        leagues: [
            { name: 'Lao Premier League', path: '/football/laos/premier' },
            { name: 'Lao League 1', path: '/football/laos/league1' },
            { name: 'Lao League 2', path: '/football/laos/league2' },
            { name: 'Lao FF Cup', path: '/football/laos/ff-cup' },
        ]
    },
    {
        name: 'Lesotho',
        countryCode: 'LS',
        leagues: [
            { name: 'Lesotho Premier League', path: '/football/lesotho/premier' },
            { name: 'Lesotho A Division', path: '/football/lesotho/a-division' },
            { name: 'Lesotho Independence Cup', path: '/football/lesotho/independence' },
        ]
    },
    {
        name: 'Lettonie',
        countryCode: 'LV',
        leagues: [
            { name: 'Virsliga', path: '/football/lettonie/virsliga' },
            { name: 'Pirma liga', path: '/football/lettonie/pirma' },
            { name: 'Otrā līga', path: '/football/lettonie/otra' },
            { name: 'Coupe de Lettonie', path: '/football/lettonie/coupe' },
        ]
    },
    {
        name: 'Liban',
        countryCode: 'LB',
        leagues: [
            { name: 'Lebanese Premier League', path: '/football/liban/premier' },
            { name: 'Lebanese Second Division', path: '/football/liban/second' },
            { name: 'Lebanese Third Division', path: '/football/liban/third' },
            { name: 'Lebanese FA Cup', path: '/football/liban/fa-cup' },
            { name: 'Lebanese Super Cup', path: '/football/liban/super-cup' },
        ]
    },
    {
        name: 'Liberia',
        countryCode: 'LR',
        leagues: [
            { name: 'Liberia First Division', path: '/football/liberia/first' },
            { name: 'Liberia Second Division', path: '/football/liberia/second' },
            { name: 'Liberia FA Cup', path: '/football/liberia/fa-cup' },
        ]
    },
    {
        name: 'Libye',
        countryCode: 'LY',
        leagues: [
            { name: 'Libyan Premier League', path: '/football/libye/premier' },
            { name: 'Libyan Second Division', path: '/football/libye/second' },
            { name: 'Libyan Cup', path: '/football/libye/cup' },
            { name: 'Libyan Super Cup', path: '/football/libye/super-cup' },
        ]
    },
    {
        name: 'Liechtenstein',
        countryCode: 'LI',
        leagues: [
            { name: 'Liechtenstein Cup', path: '/football/liechtenstein/coupe' },
        ]
    },
    {
        name: 'Lituanie',
        countryCode: 'LT',
        leagues: [
            { name: 'A Lyga', path: '/football/lituanie/a-lyga' },
            { name: 'Pirma lyga', path: '/football/lituanie/pirma' },
            { name: 'Antra lyga', path: '/football/lituanie/antra' },
            { name: 'Coupe de Lituanie', path: '/football/lituanie/coupe' },
            { name: 'Supercoupe', path: '/football/lituanie/supercoupe' },
        ]
    },
    {
        name: 'Luxembourg',
        countryCode: 'LU',
        leagues: [
            { name: 'BGL Ligue', path: '/football/luxembourg/bgl' },
            { name: 'Division of Honour', path: '/football/luxembourg/honour' },
            { name: '1. Division', path: '/football/luxembourg/1-division' },
            { name: '2. Division', path: '/football/luxembourg/2-division' },
            { name: 'Coupe du Luxembourg', path: '/football/luxembourg/coupe' },
        ]
    },

    // M
    {
        name: 'Macédoine du Nord',
        countryCode: 'MK',
        leagues: [
            { name: 'Macedonian First League', path: '/football/macedoine/first' },
            { name: 'Macedonian Second League', path: '/football/macedoine/second' },
            { name: 'Macedonian Third League', path: '/football/macedoine/third' },
            { name: 'Coupe de Macédoine', path: '/football/macedoine/coupe' },
        ]
    },
    {
        name: 'Madagascar',
        countryCode: 'MG',
        leagues: [
            { name: 'Pro League', path: '/football/madagascar/pro' },
            { name: 'Deuxième Division', path: '/football/madagascar/deuxieme' },
            { name: 'Coupe de Madagascar', path: '/football/madagascar/coupe' },
            { name: 'Super Coupe', path: '/football/madagascar/super-coupe' },
        ]
    },
    {
        name: 'Malaisie',
        countryCode: 'MY',
        leagues: [
            { name: 'Malaysia Super League', path: '/football/malaisie/super' },
            { name: 'Malaysia Premier League', path: '/football/malaisie/premier' },
            { name: 'Malaysia M3 League', path: '/football/malaisie/m3' },
            { name: 'Malaysia FA Cup', path: '/football/malaisie/fa-cup' },
            { name: 'Malaysia Cup', path: '/football/malaisie/malaysia-cup' },
        ]
    },
    {
        name: 'Malawi',
        countryCode: 'MW',
        leagues: [
            { name: 'Malawi Super League', path: '/football/malawi/super' },
            { name: 'Malawi First Division', path: '/football/malawi/first' },
            { name: 'Malawi FAM Cup', path: '/football/malawi/fam-cup' },
        ]
    },
    {
        name: 'Maldives',
        countryCode: 'MV',
        leagues: [
            { name: 'Dhivehi Premier League', path: '/football/maldives/dhivehi' },
            { name: 'Second Division', path: '/football/maldives/second' },
            { name: 'Third Division', path: '/football/maldives/third' },
            { name: 'FA Cup', path: '/football/maldives/fa-cup' },
            { name: "President's Cup", path: '/football/maldives/president-cup' },
        ]
    },
    {
        name: 'Mali',
        countryCode: 'ML',
        leagues: [
            { name: 'Première Division', path: '/football/mali/premiere' },
            { name: 'Deuxième Division', path: '/football/mali/deuxieme' },
            { name: 'Coupe du Mali', path: '/football/mali/coupe' },
            { name: 'Super Coupe', path: '/football/mali/super-coupe' },
        ]
    },
    {
        name: 'Malte',
        countryCode: 'MT',
        leagues: [
            { name: 'Maltese Premier League', path: '/football/malte/premier' },
            { name: 'Maltese Challenge League', path: '/football/malte/challenge' },
            { name: 'Maltese National League', path: '/football/malte/national' },
            { name: 'FA Trophy', path: '/football/malte/fa-trophy' },
            { name: 'Super Cup', path: '/football/malte/super-cup' },
        ]
    },
    {
        name: 'Maroc',
        countryCode: 'MA',
        leagues: [
            { name: 'Botola Pro', path: '/football/maroc/botola-pro' },
            { name: 'Botola 2', path: '/football/maroc/botola2' },
            { name: 'National', path: '/football/maroc/national' },
            { name: 'Coupe du Trône', path: '/football/maroc/coupe-trone' },
        ]
    },
    {
        name: 'Marshall',
        countryCode: 'MH',
        leagues: [
            { name: 'Marshall Islands Championship', path: '/football/marshall/championship' },
        ]
    },
    {
        name: 'Maurice',
        countryCode: 'MU',
        leagues: [
            { name: 'Mauritian Premier League', path: '/football/maurice/premier' },
            { name: 'Mauritian First Division', path: '/football/maurice/first' },
            { name: 'Mauritian Cup', path: '/football/maurice/coupe' },
            { name: 'Mauritian Republic Cup', path: '/football/maurice/republic-cup' },
        ]
    },
    {
        name: 'Mauritanie',
        countryCode: 'MR',
        leagues: [
            { name: 'Ligue 1', path: '/football/mauritanie/ligue1' },
            { name: 'Ligue 2', path: '/football/mauritanie/ligue2' },
            { name: 'Coupe de Mauritanie', path: '/football/mauritanie/coupe' },
            { name: 'Super Coupe', path: '/football/mauritanie/super-coupe' },
        ]
    },
    {
        name: 'Mexique',
        countryCode: 'MX',
        leagues: [
            { name: 'Liga MX', path: '/football/mexique/liga-mx' },
            { name: 'Liga de Expansión', path: '/football/mexique/expansion' },
            { name: 'Liga Premier', path: '/football/mexique/premier' },
            { name: 'Liga TDP', path: '/football/mexique/tdp' },
            { name: 'Copa MX', path: '/football/mexique/copa-mx' },
            { name: 'Campeón de Campeones', path: '/football/mexique/campeon' },
        ]
    },
    {
        name: 'Micronésie',
        countryCode: 'FM',
        leagues: [
            { name: 'Micronesia Championship', path: '/football/micronesie/championship' },
        ]
    },
    {
        name: 'Moldavie',
        countryCode: 'MD',
        leagues: [
            { name: 'Super Liga', path: '/football/moldavie/super-liga' },
            { name: 'Liga 1', path: '/football/moldavie/liga1' },
            { name: 'Liga 2', path: '/football/moldavie/liga2' },
            { name: 'Coupe de Moldavie', path: '/football/moldavie/coupe' },
            { name: 'Supercoupe', path: '/football/moldavie/supercoupe' },
        ]
    },
    {
        name: 'Monaco',
        countryCode: 'MC',
        leagues: [
            { name: 'Monaco Championship', path: '/football/monaco/championship' },
        ]
    },
    {
        name: 'Mongolie',
        countryCode: 'MN',
        leagues: [
            { name: 'Mongolian Premier League', path: '/football/mongolie/premier' },
            { name: 'Mongolian First League', path: '/football/mongolie/first' },
            { name: 'Mongolia Cup', path: '/football/mongolie/coupe' },
            { name: 'Super Cup', path: '/football/mongolie/super-cup' },
        ]
    },
    {
        name: 'Monténégro',
        countryCode: 'ME',
        leagues: [
            { name: 'First League', path: '/football/montenegro/first' },
            { name: 'Second League', path: '/football/montenegro/second' },
            { name: 'Third League', path: '/football/montenegro/third' },
            { name: 'Coupe du Monténégro', path: '/football/montenegro/coupe' },
        ]
    },
    {
        name: 'Mozambique',
        countryCode: 'MZ',
        leagues: [
            { name: 'Moçambola', path: '/football/mozambique/mocambola' },
            { name: 'Segunda Divisão', path: '/football/mozambique/segunda' },
            { name: 'Taça de Moçambique', path: '/football/mozambique/taca' },
            { name: 'Supertaça', path: '/football/mozambique/supertaca' },
        ]
    },

    // N
    {
        name: 'Namibie',
        countryCode: 'NA',
        leagues: [
            { name: 'Namibia Premier League', path: '/football/namibie/premier' },
            { name: 'Namibia First Division', path: '/football/namibie/first' },
            { name: 'Namibia FA Cup', path: '/football/namibie/fa-cup' },
            { name: 'Namibia Super Cup', path: '/football/namibie/super-cup' },
        ]
    },
    {
        name: 'Nauru',
        countryCode: 'NR',
        leagues: [
            { name: 'Nauru Championship', path: '/football/nauru/championship' },
        ]
    },
    {
        name: 'Népal',
        countryCode: 'NP',
        leagues: [
            { name: 'Nepal Super League', path: '/football/nepal/super' },
            { name: "Martyr's Memorial A-Division", path: '/football/nepal/a-division' },
            { name: "Martyr's Memorial B-Division", path: '/football/nepal/b-division' },
            { name: 'Nepal FA Cup', path: '/football/nepal/fa-cup' },
        ]
    },
    {
        name: 'Nicaragua',
        countryCode: 'NI',
        leagues: [
            { name: 'Liga Primera', path: '/football/nicaragua/primera' },
            { name: 'Segunda División', path: '/football/nicaragua/segunda' },
            { name: 'Tercera División', path: '/football/nicaragua/tercera' },
            { name: 'Copa de Nicaragua', path: '/football/nicaragua/copa' },
        ]
    },
    {
        name: 'Niger',
        countryCode: 'NE',
        leagues: [
            { name: 'Ligue 1', path: '/football/niger/ligue1' },
            { name: 'Ligue 2', path: '/football/niger/ligue2' },
            { name: 'Coupe du Niger', path: '/football/niger/coupe' },
        ]
    },
    {
        name: 'Nigeria',
        countryCode: 'NG',
        leagues: [
            { name: 'Nigeria Premier League', path: '/football/nigeria/premier' },
            { name: 'Nigeria National League', path: '/football/nigeria/national' },
            { name: 'Nigeria Nationwide League', path: '/football/nigeria/nationwide' },
            { name: 'FA Cup', path: '/football/nigeria/fa-cup' },
            { name: 'Super Cup', path: '/football/nigeria/super-cup' },
        ]
    },
    {
        name: 'Norvège',
        countryCode: 'NO',
        leagues: [
            { name: 'Eliteserien', path: '/football/norvege/eliteserien' },
            { name: 'OBOS-ligaen', path: '/football/norvege/obos' },
            { name: 'PostNord-ligaen', path: '/football/norvege/postnord' },
            { name: 'Norsk Tipping-ligaen', path: '/football/norvege/norsk' },
            { name: 'Coupe de Norvège', path: '/football/norvege/coupe' },
        ]
    },
    {
        name: 'Nouvelle-Calédonie',
        countryCode: 'NC',
        leagues: [
            { name: 'Super Ligue', path: '/football/nouvelle-caledonie/super' },
            { name: 'Seconde Ligue', path: '/football/nouvelle-caledonie/seconde' },
            { name: 'Coupe de Calédonie', path: '/football/nouvelle-caledonie/coupe' },
        ]
    },
    {
        name: 'Nouvelle-Zélande',
        countryCode: 'NZ',
        leagues: [
            { name: 'National League', path: '/football/nouvelle-zelande/national' },
            { name: 'Central League', path: '/football/nouvelle-zelande/central' },
            { name: 'Northern League', path: '/football/nouvelle-zelande/northern' },
            { name: 'Southern League', path: '/football/nouvelle-zelande/southern' },
            { name: 'Chatham Cup', path: '/football/nouvelle-zelande/chatham-cup' },
        ]
    },

    // O
    {
        name: 'Oman',
        countryCode: 'OM',
        leagues: [
            { name: 'Oman Professional League', path: '/football/oman/pro' },
            { name: 'Oman First Division', path: '/football/oman/first' },
            { name: 'Oman Second Division', path: '/football/oman/second' },
            { name: 'Sultan Qaboos Cup', path: '/football/oman/sultan-cup' },
            { name: 'Super Cup', path: '/football/oman/super-cup' },
        ]
    },
    {
        name: 'Ouganda',
        countryCode: 'UG',
        leagues: [
            { name: 'Uganda Premier League', path: '/football/ouganda/premier' },
            { name: 'Uganda Big League', path: '/football/ouganda/big' },
            { name: 'Uganda Regional League', path: '/football/ouganda/regional' },
            { name: 'Uganda Cup', path: '/football/ouganda/coupe' },
            { name: 'Super Cup', path: '/football/ouganda/super-cup' },
        ]
    },
    {
        name: 'Ouzbékistan',
        countryCode: 'UZ',
        leagues: [
            { name: 'Uzbekistan Super League', path: '/football/ouzbekistan/super' },
            { name: 'Uzbekistan Pro League', path: '/football/ouzbekistan/pro' },
            { name: 'Uzbekistan First League', path: '/football/ouzbekistan/first' },
            { name: 'Uzbekistan Cup', path: '/football/ouzbekistan/coupe' },
            { name: 'Uzbekistan Super Cup', path: '/football/ouzbekistan/super-cup' },
            { name: 'Uzbekistan League Cup', path: '/football/ouzbekistan/league-cup' },
        ]
    },

    // P
    {
        name: 'Pakistan',
        countryCode: 'PK',
        leagues: [
            { name: 'Pakistan Premier League', path: '/football/pakistan/premier' },
            { name: 'Pakistan Football Federation League', path: '/football/pakistan/pff' },
            { name: 'National Challenge Cup', path: '/football/pakistan/challenge-cup' },
        ]
    },
    {
        name: 'Palaos',
        countryCode: 'PW',
        leagues: [
            { name: 'Palau Soccer League', path: '/football/palaos/soccer-league' },
            { name: 'Palau FA Cup', path: '/football/palaos/fa-cup' },
        ]
    },
    {
        name: 'Palestine',
        countryCode: 'PS',
        leagues: [
            { name: 'West Bank Premier League', path: '/football/palestine/west-bank' },
            { name: 'Gaza Strip Premier League', path: '/football/palestine/gaza' },
            { name: 'Palestine Cup', path: '/football/palestine/coupe' },
            { name: 'Palestine Super Cup', path: '/football/palestine/super-cup' },
        ]
    },
    {
        name: 'Panama',
        countryCode: 'PA',
        leagues: [
            { name: 'Liga Panameña', path: '/football/panama/liga' },
            { name: 'Liga Prom', path: '/football/panama/prom' },
            { name: 'Copa Panamá', path: '/football/panama/copa' },
        ]
    },
    {
        name: 'Papouasie-Nouvelle-Guinée',
        countryCode: 'PG',
        leagues: [
            { name: 'Papua New Guinea National League', path: '/football/papouasie/national' },
            { name: 'Papua New Guinea FA Cup', path: '/football/papouasie/fa-cup' },
        ]
    },
    {
        name: 'Paraguay',
        countryCode: 'PY',
        leagues: [
            { name: 'Primera División', path: '/football/paraguay/primera' },
            { name: 'División Intermedia', path: '/football/paraguay/intermedia' },
            { name: 'Tercera División', path: '/football/paraguay/tercera' },
            { name: 'Copa Paraguay', path: '/football/paraguay/copa' },
            { name: 'Supercopa Paraguay', path: '/football/paraguay/supercopa' },
        ]
    },
    {
        name: 'Pays-Bas',
        countryCode: 'NL',
        leagues: [
            { name: 'Eredivisie', path: '/football/pays-bas/eredivisie' },
            { name: 'Eerste Divisie', path: '/football/pays-bas/eerste' },
            { name: 'Tweede Divisie', path: '/football/pays-bas/tweede' },
            { name: 'Derde Divisie', path: '/football/pays-bas/derde' },
            { name: 'Vierde Divisie', path: '/football/pays-bas/vierde' },
            { name: 'KNVB Beker', path: '/football/pays-bas/knvb' },
            { name: 'Johan Cruijff Shield', path: '/football/pays-bas/johan-shield' },
        ]
    },
    {
        name: 'Pays de Galles',
        countryCode: 'GB-WLS',
        leagues: [
            { name: 'Cymru Premier', path: '/football/pays-galles/cymru-premier' },
            { name: 'Cymru North', path: '/football/pays-galles/cymru-north' },
            { name: 'Cymru South', path: '/football/pays-galles/cymru-south' },
            { name: 'Welsh Cup', path: '/football/pays-galles/welsh-cup' },
            { name: 'Welsh League Cup', path: '/football/pays-galles/league-cup' },
        ]
    },
    {
        name: 'Pérou',
        countryCode: 'PE',
        leagues: [
            { name: 'Liga 1', path: '/football/perou/liga1' },
            { name: 'Liga 2', path: '/football/perou/liga2' },
            { name: 'Copa Perú', path: '/football/perou/copa-peru' },
            { name: 'Supercopa Perú', path: '/football/perou/supercopa' },
        ]
    },
    {
        name: 'Philippines',
        countryCode: 'PH',
        leagues: [
            { name: 'Philippines Football League', path: '/football/philippines/pfl' },
            { name: 'Philippines Second Division', path: '/football/philippines/second' },
            { name: 'Copa Paulino Alcantara', path: '/football/philippines/copa' },
        ]
    },
    {
        name: 'Pologne',
        countryCode: 'PL',
        leagues: [
            { name: 'Ekstraklasa', path: '/football/pologne/ekstraklasa' },
            { name: 'I liga', path: '/football/pologne/i-liga' },
            { name: 'II liga', path: '/football/pologne/ii-liga' },
            { name: 'III liga', path: '/football/pologne/iii-liga' },
            { name: 'Coupe de Pologne', path: '/football/pologne/coupe' },
            { name: 'Supercoupe de Pologne', path: '/football/pologne/supercoupe' },
        ]
    },
    {
        name: 'Polynésie française',
        countryCode: 'PF',
        leagues: [
            { name: 'Ligue 1', path: '/football/polynesie/ligue1' },
            { name: 'Ligue 2', path: '/football/polynesie/ligue2' },
            { name: 'Coupe de Polynésie', path: '/football/polynesie/coupe' },
        ]
    },
    {
        name: 'Porto Rico',
        countryCode: 'PR',
        leagues: [
            { name: 'Puerto Rico Soccer League', path: '/football/porto-rico/prsl' },
            { name: 'Liga Nacional', path: '/football/porto-rico/nacional' },
            { name: 'Copa de Puerto Rico', path: '/football/porto-rico/copa' },
        ]
    },
    {
        name: 'Portugal',
        countryCode: 'PT',
        leagues: [
            { name: 'Primeira Liga', path: '/football/portugal/primeira' },
            { name: 'Liga Portugal 2', path: '/football/portugal/liga2' },
            { name: 'Liga 3', path: '/football/portugal/liga3' },
            { name: 'Campeonato de Portugal', path: '/football/portugal/campeonato' },
            { name: 'Taça de Portugal', path: '/football/portugal/taca' },
            { name: 'Taça da Liga', path: '/football/portugal/taca-liga' },
            { name: 'Supertaça', path: '/football/portugal/supertaca' },
        ]
    },

    // Q
    {
        name: 'Qatar',
        countryCode: 'QA',
        leagues: [
            { name: 'Qatar Stars League', path: '/football/qatar/stars' },
            { name: 'Qatar Second Division', path: '/football/qatar/second' },
            { name: 'Qatar Second Division B', path: '/football/qatar/second-b' },
            { name: 'Emir of Qatar Cup', path: '/football/qatar/emir-cup' },
            { name: 'Qatar Cup', path: '/football/qatar/qatar-cup' },
            { name: 'Sheikh Jassim Cup', path: '/football/qatar/jassim-cup' },
        ]
    },

    // R
    {
        name: 'République centrafricaine',
        countryCode: 'CF',
        leagues: [
            { name: 'Championnat de Centrafrique', path: '/football/centrafrique/championnat' },
            { name: 'Coupe de Centrafrique', path: '/football/centrafrique/coupe' },
        ]
    },
    {
        name: 'République démocratique du Congo',
        countryCode: 'CD',
        leagues: [
            { name: 'Linafoot', path: '/football/rdc/linafoot' },
            { name: 'Linafoot Ligue 2', path: '/football/rdc/linafoot2' },
            { name: 'Coupe du Congo', path: '/football/rdc/coupe' },
            { name: 'Super Coupe', path: '/football/rdc/super-coupe' },
        ]
    },
    {
        name: 'République dominicaine',
        countryCode: 'DO',
        leagues: [
            { name: 'Liga Dominicana', path: '/football/dominique/liga' },
            { name: 'Segunda División', path: '/football/dominique/segunda' },
            { name: 'Copa Dominicana', path: '/football/dominique/copa' },
        ]
    },
    {
        name: 'République tchèque',
        countryCode: 'CZ',
        leagues: [
            { name: 'Fortuna Liga', path: '/football/tchequie/fortuna' },
            { name: 'Fortuna Národní Liga', path: '/football/tchequie/narodni' },
            { name: 'ČFL', path: '/football/tchequie/cfl' },
            { name: 'MSFL', path: '/football/tchequie/msfl' },
            { name: 'Coupe de République tchèque', path: '/football/tchequie/coupe' },
        ]
    },
    {
        name: 'Roumanie',
        countryCode: 'RO',
        leagues: [
            { name: 'Liga I', path: '/football/roumanie/liga1' },
            { name: 'Liga II', path: '/football/roumanie/liga2' },
            { name: 'Liga III', path: '/football/roumanie/liga3' },
            { name: 'Liga IV', path: '/football/roumanie/liga4' },
            { name: 'Cupa României', path: '/football/roumanie/cupa' },
            { name: 'Supercupa României', path: '/football/roumanie/supercupa' },
        ]
    },
    {
        name: 'Royaume-Uni',
        countryCode: 'GB',
        leagues: [
            { name: 'UK Championship', path: '/football/uk/championship' },
        ]
    },
    {
        name: 'Russie',
        countryCode: 'RU',
        leagues: [
            { name: 'Premier Liga', path: '/football/russie/premier' },
            { name: 'First Liga', path: '/football/russie/first' },
            { name: 'Second Liga', path: '/football/russie/second' },
            { name: 'Third Liga', path: '/football/russie/third' },
            { name: 'Russian Cup', path: '/football/russie/coupe' },
            { name: 'Super Cup', path: '/football/russie/super-cup' },
        ]
    },
    {
        name: 'Rwanda',
        countryCode: 'RW',
        leagues: [
            { name: 'Rwanda Premier League', path: '/football/rwanda/premier' },
            { name: 'Rwanda Second Division', path: '/football/rwanda/second' },
            { name: 'Rwanda Cup', path: '/football/rwanda/coupe' },
            { name: 'Rwanda Super Cup', path: '/football/rwanda/super-cup' },
        ]
    },

    // S
    {
        name: 'Saint-Christophe-et-Niévès',
        countryCode: 'KN',
        leagues: [
            { name: 'SKNFA Premier League', path: '/football/saint-christophe/premier' },
            { name: 'SKNFA First Division', path: '/football/saint-christophe/first' },
            { name: 'SKNFA Cup', path: '/football/saint-christophe/coupe' },
        ]
    },
    {
        name: 'Saint-Marin',
        countryCode: 'SM',
        leagues: [
            { name: 'Campionato Sammarinese', path: '/football/saint-marin/campionato' },
            { name: 'Coppa Titano', path: '/football/saint-marin/coppa' },
            { name: 'Super Coppa', path: '/football/saint-marin/super-coppa' },
        ]
    },
    {
        name: 'Saint-Vincent-et-les-Grenadines',
        countryCode: 'VC',
        leagues: [
            { name: 'NLA Premier League', path: '/football/saint-vincent/premier' },
            { name: 'NLA First Division', path: '/football/saint-vincent/first' },
            { name: 'NLA Cup', path: '/football/saint-vincent/coupe' },
        ]
    },
    {
        name: 'Sainte-Lucie',
        countryCode: 'LC',
        leagues: [
            { name: 'SLFA First Division', path: '/football/sainte-lucie/first' },
            { name: 'SLFA Second Division', path: '/football/sainte-lucie/second' },
            { name: 'SLFA Cup', path: '/football/sainte-lucie/coupe' },
        ]
    },
    {
        name: 'Salvador',
        countryCode: 'SV',
        leagues: [
            { name: 'Primera División', path: '/football/salvador/primera' },
            { name: 'Segunda División', path: '/football/salvador/segunda' },
            { name: 'Tercera División', path: '/football/salvador/tercera' },
            { name: 'Copa El Salvador', path: '/football/salvador/copa' },
        ]
    },
    {
        name: 'Samoa',
        countryCode: 'WS',
        leagues: [
            { name: 'Samoa National League', path: '/football/samoa/national' },
            { name: 'Samoa Cup', path: '/football/samoa/coupe' },
        ]
    },
    {
        name: 'Sao Tomé-et-Principe',
        countryCode: 'ST',
        leagues: [
            { name: 'Campeonato Nacional', path: '/football/sao-tome/nacional' },
            { name: 'Taça Nacional', path: '/football/sao-tome/taca' },
        ]
    },
    {
        name: 'Sénégal',
        countryCode: 'SN',
        leagues: [
            { name: 'Ligue 1', path: '/football/senegal/ligue1' },
            { name: 'Ligue 2', path: '/football/senegal/ligue2' },
            { name: 'National 1', path: '/football/senegal/national1' },
            { name: 'Coupe du Sénégal', path: '/football/senegal/coupe' },
            { name: 'Super Coupe', path: '/football/senegal/super-coupe' },
        ]
    },
    {
        name: 'Serbie',
        countryCode: 'RS',
        leagues: [
            { name: 'Super Liga', path: '/football/serbie/super-liga' },
            { name: 'Prva Liga', path: '/football/serbie/prva' },
            { name: 'Srpska Liga', path: '/football/serbie/srpska' },
            { name: 'Coupe de Serbie', path: '/football/serbie/coupe' },
        ]
    },
    {
        name: 'Seychelles',
        countryCode: 'SC',
        leagues: [
            { name: 'Seychelles Premier League', path: '/football/seychelles/premier' },
            { name: 'Seychelles Second Division', path: '/football/seychelles/second' },
            { name: 'Seychelles FA Cup', path: '/football/seychelles/fa-cup' },
        ]
    },
    {
        name: 'Sierra Leone',
        countryCode: 'SL',
        leagues: [
            { name: 'Sierra Leone Premier League', path: '/football/sierra-leone/premier' },
            { name: 'Sierra Leone First Division', path: '/football/sierra-leone/first' },
            { name: 'Sierra Leone FA Cup', path: '/football/sierra-leone/fa-cup' },
        ]
    },
    {
        name: 'Singapour',
        countryCode: 'SG',
        leagues: [
            { name: 'Singapore Premier League', path: '/football/singapour/premier' },
            { name: 'Singapore Football League', path: '/football/singapour/league' },
            { name: 'Singapore Cup', path: '/football/singapour/coupe' },
            { name: 'Singapore Community Shield', path: '/football/singapour/community-shield' },
        ]
    },
    {
        name: 'Slovaquie',
        countryCode: 'SK',
        leagues: [
            { name: 'Niké Liga', path: '/football/slovaquie/nike' },
            { name: '2. Liga', path: '/football/slovaquie/2-liga' },
            { name: '3. Liga', path: '/football/slovaquie/3-liga' },
            { name: '4. Liga', path: '/football/slovaquie/4-liga' },
            { name: 'Coupe de Slovaquie', path: '/football/slovaquie/coupe' },
        ]
    },
    {
        name: 'Slovénie',
        countryCode: 'SI',
        leagues: [
            { name: 'PrvaLiga', path: '/football/slovenie/prva' },
            { name: '2. SNL', path: '/football/slovenie/2-snl' },
            { name: '3. SNL', path: '/football/slovenie/3-snl' },
            { name: 'Coupe de Slovénie', path: '/football/slovenie/coupe' },
        ]
    },
    {
        name: 'Somalie',
        countryCode: 'SO',
        leagues: [
            { name: 'Somalia Premier League', path: '/football/somalie/premier' },
            { name: 'Somalia Second Division', path: '/football/somalie/second' },
            { name: 'Somalia Cup', path: '/football/somalie/coupe' },
        ]
    },
    {
        name: 'Soudan',
        countryCode: 'SD',
        leagues: [
            { name: 'Sudan Premier League', path: '/football/soudan/premier' },
            { name: 'Sudan Second Division', path: '/football/soudan/second' },
            { name: 'Sudan Cup', path: '/football/soudan/coupe' },
        ]
    },
    {
        name: 'Soudan du Sud',
        countryCode: 'SS',
        leagues: [
            { name: 'South Sudan Premier League', path: '/football/soudan-sud/premier' },
            { name: 'South Sudan Cup', path: '/football/soudan-sud/coupe' },
        ]
    },
    {
        name: 'Sri Lanka',
        countryCode: 'LK',
        leagues: [
            { name: 'Sri Lanka Super League', path: '/football/sri-lanka/super' },
            { name: 'Sri Lanka First Division', path: '/football/sri-lanka/first' },
            { name: 'Sri Lanka FA Cup', path: '/football/sri-lanka/fa-cup' },
        ]
    },
    {
        name: 'Suède',
        countryCode: 'SE',
        leagues: [
            { name: 'Allsvenskan', path: '/football/suede/allsvenskan' },
            { name: 'Superettan', path: '/football/suede/superettan' },
            { name: 'Ettan', path: '/football/suede/ettan' },
            { name: 'Division 2', path: '/football/suede/division2' },
            { name: 'Division 3', path: '/football/suede/division3' },
            { name: 'Svenska Cupen', path: '/football/suede/svenska-cupen' },
        ]
    },
    {
        name: 'Suisse',
        countryCode: 'CH',
        leagues: [
            { name: 'Super League', path: '/football/suisse/super-league' },
            { name: 'Challenge League', path: '/football/suisse/challenge' },
            { name: 'Promotion League', path: '/football/suisse/promotion' },
            { name: '1. Liga', path: '/football/suisse/1-liga' },
            { name: '2. Liga', path: '/football/suisse/2-liga' },
            { name: 'Coupe de Suisse', path: '/football/suisse/coupe' },
        ]
    },
    {
        name: 'Suriname',
        countryCode: 'SR',
        leagues: [
            { name: 'Suriname Major League', path: '/football/suriname/major' },
            { name: 'Suriname First Division', path: '/football/suriname/first' },
            { name: 'Suriname Cup', path: '/football/suriname/coupe' },
            { name: "Suriname President's Cup", path: '/football/suriname/president-cup' },
        ]
    },
    {
        name: 'Syrie',
        countryCode: 'SY',
        leagues: [
            { name: 'Syrian Premier League', path: '/football/syrie/premier' },
            { name: 'Syrian First Division', path: '/football/syrie/first' },
            { name: 'Syrian Cup', path: '/football/syrie/coupe' },
        ]
    },

    // T
    {
        name: 'Tadjikistan',
        countryCode: 'TJ',
        leagues: [
            { name: 'Tajikistan Premier League', path: '/football/tadjikistan/premier' },
            { name: 'Tajikistan First League', path: '/football/tadjikistan/first' },
            { name: 'Tajikistan Cup', path: '/football/tadjikistan/coupe' },
            { name: 'Tajikistan Super Cup', path: '/football/tadjikistan/super-cup' },
        ]
    },
    {
        name: 'Taïwan',
        countryCode: 'TW',
        leagues: [
            { name: 'Taiwan Premier League', path: '/football/taiwan/premier' },
            { name: 'Taiwan Second Division', path: '/football/taiwan/second' },
            { name: 'Taiwan FA Cup', path: '/football/taiwan/fa-cup' },
        ]
    },
    {
        name: 'Tanzanie',
        countryCode: 'TZ',
        leagues: [
            { name: 'Tanzania Premier League', path: '/football/tanzanie/premier' },
            { name: 'Tanzania First Division', path: '/football/tanzanie/first' },
            { name: 'Tanzania Second Division', path: '/football/tanzanie/second' },
            { name: 'Tanzania FA Cup', path: '/football/tanzanie/fa-cup' },
            { name: 'Tanzania Community Shield', path: '/football/tanzanie/community-shield' },
        ]
    },
    {
        name: 'Tchad',
        countryCode: 'TD',
        leagues: [
            { name: "Ligue de N'Djaména", path: '/football/tchad/ndjamena' },
            { name: 'Coupe du Tchad', path: '/football/tchad/coupe' },
        ]
    },
    {
        name: 'Thaïlande',
        countryCode: 'TH',
        leagues: [
            { name: 'Thai League 1', path: '/football/thailande/t1' },
            { name: 'Thai League 2', path: '/football/thailande/t2' },
            { name: 'Thai League 3', path: '/football/thailande/t3' },
            { name: 'Thailand Semi-Pro League', path: '/football/thailande/semi-pro' },
            { name: 'FA Cup', path: '/football/thailande/fa-cup' },
            { name: 'League Cup', path: '/football/thailande/league-cup' },
            { name: 'Champions Cup', path: '/football/thailande/champions-cup' },
        ]
    },
    {
        name: 'Timor oriental',
        countryCode: 'TL',
        leagues: [
            { name: 'Liga Futebol', path: '/football/timor/liga' },
            { name: 'Segunda Divisão', path: '/football/timor/segunda' },
            { name: 'Taça 12 de Novembro', path: '/football/timor/taca' },
        ]
    },
    {
        name: 'Togo',
        countryCode: 'TG',
        leagues: [
            { name: 'Championnat National', path: '/football/togo/championnat' },
            { name: 'Deuxième Division', path: '/football/togo/deuxieme' },
            { name: 'Coupe du Togo', path: '/football/togo/coupe' },
            { name: 'Super Coupe', path: '/football/togo/super-coupe' },
        ]
    },
    {
        name: 'Tonga',
        countryCode: 'TO',
        leagues: [
            { name: 'Tonga Major League', path: '/football/tonga/major' },
            { name: 'Tonga Cup', path: '/football/tonga/coupe' },
        ]
    },
    {
        name: 'Trinité-et-Tobago',
        countryCode: 'TT',
        leagues: [
            { name: 'TT Premier League', path: '/football/trinite/premier' },
            { name: 'TT First Division', path: '/football/trinite/first' },
            { name: 'TT Super League', path: '/football/trinite/super' },
            { name: 'FA Trophy', path: '/football/trinite/fa-trophy' },
            { name: 'Pro Bowl', path: '/football/trinite/pro-bowl' },
        ]
    },
    {
        name: 'Tunisie',
        countryCode: 'TN',
        leagues: [
            { name: 'Ligue 1', path: '/football/tunisie/ligue1' },
            { name: 'Ligue 2', path: '/football/tunisie/ligue2' },
            { name: 'Ligue 3', path: '/football/tunisie/ligue3' },
            { name: 'Coupe de Tunisie', path: '/football/tunisie/coupe' },
            { name: 'Super Coupe', path: '/football/tunisie/super-coupe' },
        ]
    },
    {
        name: 'Turkménistan',
        countryCode: 'TM',
        leagues: [
            { name: 'Ýokary Liga', path: '/football/turkmenistan/yokary' },
            { name: 'Birinji Liga', path: '/football/turkmenistan/birinji' },
            { name: 'Coupe du Turkménistan', path: '/football/turkmenistan/coupe' },
            { name: 'Super Coupe', path: '/football/turkmenistan/super-coupe' },
        ]
    },
    {
        name: 'Turquie',
        countryCode: 'TR',
        leagues: [
            { name: 'Süper Lig', path: '/football/turquie/super-lig' },
            { name: '1. Lig', path: '/football/turquie/1-lig' },
            { name: '2. Lig', path: '/football/turquie/2-lig' },
            { name: '3. Lig', path: '/football/turquie/3-lig' },
            { name: 'Bölgesel Amatör Lig', path: '/football/turquie/bal' },
            { name: 'Türkiye Kupası', path: '/football/turquie/coupe' },
            { name: 'Süper Kupa', path: '/football/turquie/super-coupe' },
        ]
    },
    {
        name: 'Tuvalu',
        countryCode: 'TV',
        leagues: [
            { name: 'Tuvalu A-Division', path: '/football/tuvalu/a-division' },
            { name: 'Tuvalu B-Division', path: '/football/tuvalu/b-division' },
            { name: 'Tuvalu Cup', path: '/football/tuvalu/coupe' },
            { name: 'Tuvalu Independence Cup', path: '/football/tuvalu/independence' },
        ]
    },

    // U
    {
        name: 'Ukraine',
        countryCode: 'UA',
        leagues: [
            { name: 'Premier Liga', path: '/football/ukraine/premier' },
            { name: 'Persha Liga', path: '/football/ukraine/persha' },
            { name: 'Druha Liga', path: '/football/ukraine/druha' },
            { name: "Coupe d'Ukraine", path: '/football/ukraine/coupe' },
            { name: "Supercoupe d'Ukraine", path: '/football/ukraine/supercoupe' },
        ]
    },
    {
        name: 'Uruguay',
        countryCode: 'UY',
        leagues: [
            { name: 'Primera División', path: '/football/uruguay/primera' },
            { name: 'Segunda División', path: '/football/uruguay/segunda' },
            { name: 'Primera División Amateur', path: '/football/uruguay/amateur' },
            { name: 'Copa Uruguay', path: '/football/uruguay/copa' },
            { name: 'Supercopa Uruguaya', path: '/football/uruguay/supercopa' },
        ]
    },

    // V
    {
        name: 'Vanuatu',
        countryCode: 'VU',
        leagues: [
            { name: 'Vanuatu Premier League', path: '/football/vanuatu/premier' },
            { name: 'Vanuatu First Division', path: '/football/vanuatu/first' },
            { name: 'Vanuatu FA Cup', path: '/football/vanuatu/fa-cup' },
        ]
    },
    {
        name: 'Vatican',
        countryCode: 'VA',
        leagues: [
            { name: 'Vatican City Championship', path: '/football/vatican/championship' },
            { name: 'Vatican City Cup', path: '/football/vatican/coupe' },
        ]
    },
    {
        name: 'Venezuela',
        countryCode: 'VE',
        leagues: [
            { name: 'Liga FUTVE', path: '/football/venezuela/futve' },
            { name: 'Segunda División', path: '/football/venezuela/segunda' },
            { name: 'Tercera División', path: '/football/venezuela/tercera' },
            { name: 'Copa Venezuela', path: '/football/venezuela/copa' },
        ]
    },
    {
        name: 'Vietnam',
        countryCode: 'VN',
        leagues: [
            { name: 'V.League 1', path: '/football/vietnam/vleague1' },
            { name: 'V.League 2', path: '/football/vietnam/vleague2' },
            { name: 'Vietnamese Second League', path: '/football/vietnam/second' },
            { name: 'Vietnamese Third League', path: '/football/vietnam/third' },
            { name: 'Vietnamese Cup', path: '/football/vietnam/coupe' },
            { name: 'Vietnamese Super Cup', path: '/football/vietnam/super-cup' },
        ]
    },

    // Y
    {
        name: 'Yémen',
        countryCode: 'YE',
        leagues: [
            { name: 'Yemeni League', path: '/football/yemen/league' },
            { name: 'Yemeni Second Division', path: '/football/yemen/second' },
            { name: 'Yemeni Cup', path: '/football/yemen/coupe' },
        ]
    },

    // Z
    {
        name: 'Zambie',
        countryCode: 'ZM',
        leagues: [
            { name: 'Zambia Super League', path: '/football/zambie/super' },
            { name: 'Zambia National Division One', path: '/football/zambie/division-one' },
            { name: 'Zambia National Division Two', path: '/football/zambie/division-two' },
            { name: 'Zambia National Division Three', path: '/football/zambie/division-three' },
            { name: 'Zambian Cup', path: '/football/zambie/coupe' },
            { name: 'Zambian Charity Shield', path: '/football/zambie/charity-shield' },
        ]
    },
    {
        name: 'Zimbabwe',
        countryCode: 'ZW',
        leagues: [
            { name: 'Zimbabwe Premier League', path: '/football/zimbabwe/premier' },
            { name: 'Zimbabwe First Division', path: '/football/zimbabwe/first' },
            { name: 'Zimbabwe Second Division', path: '/football/zimbabwe/second' },
            { name: 'Zimbabwe Third Division', path: '/football/zimbabwe/third' },
            { name: 'Zimbabwe Cup', path: '/football/zimbabwe/coupe' },
            { name: 'Zimbabwe Independence Trophy', path: '/football/zimbabwe/independence' },
        ]
    },
];

const sports: Sport[] = [
    {
        id: 'football',
        name: 'Football',
        sportSvg: footballSvg,
        topCompetitions: [
            { name: 'Espagne LaLiga', countryCode: 'ES', path: '/competition/laliga' },
            { name: 'Angl. Premier League', countryCode: 'GB-ENG', path: '/competition/premier-league' },
            { name: 'Allemagne Bundesliga', countryCode: 'DE', path: '/competition/bundesliga' },
            { name: "Ligue 1 McDonald's®", countryCode: 'FR', path: '/competition/ligue1' },
            { name: 'Italie Serie A', countryCode: 'IT', path: '/competition/serie-a' },
        ],
        countries: footballCountries,
    },
];

/* ─── Component ──────────────────────────────────────────── */
const SportsMenu: React.FC = () => {
    const [expandedSportId, setExpandedSportId] = useState<string | null>(null);
    const [expandedCountryId, setExpandedCountryId] = useState<string | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedLeague, setSelectedLeague] = useState<{ name: string; country: string } | null>(null);

    const toggleSport = (id: string) =>
        setExpandedSportId(prev => (prev === id ? null : id));

    const toggleCountry = (key: string) =>
        setExpandedCountryId(prev => (prev === key ? null : key));

    const handleLeagueClick = (league: { name: string; country: string }) => {
        setSelectedLeague(league);
        setShowModal(true);
    };

    return (
        <>
            {/* Modal pour championnats bloqués */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-primary-50 rounded-full">
                                    <Lock className="text-primary" size={24} />
                                </div>
                                <h3 className="font-krona text-lg text-gray-900">
                                    Championnat non disponible
                                </h3>
                            </div>

                            {selectedLeague && (
                                <div className="mb-4">
                                    <p className="font-poppins text-gray-600">
                                        Le championnat <span className="font-semibold text-primary">"{selectedLeague.name}"</span>
                                    </p>
                                    <p className="font-poppins text-gray-600">
                                        de <span className="font-semibold text-secondary">{selectedLeague.country}</span> n'est pas encore disponible.
                                    </p>
                                </div>
                            )}

                            <div className="bg-gray-50 rounded-lg p-4 mb-6">
                                <p className="font-poppins text-sm text-gray-500">
                                    <span className="font-semibold text-gray-700">Raison :</span> Ce championnat n'a pas encore été débloqué sur le site.
                                </p>
                            </div>

                            <p className="font-poppins text-sm text-gray-500 mb-6">
                                Vous pouvez faire une demande à l'administrateur pour débloquer ce championnat.
                            </p>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => {
                                        console.log('Demande envoyée pour:', selectedLeague);
                                        setShowModal(false);
                                    }}
                                    className="flex-1 bg-primary text-white font-poppins font-medium py-2.5 rounded-lg hover:bg-primary-600 transition-colors"
                                >
                                    Faire la demande
                                </button>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 bg-gray-100 text-gray-700 font-poppins font-medium py-2.5 rounded-lg hover:bg-gray-200 transition-colors"
                                >
                                    Annuler
                                </button>
                            </div>

                            <button
                                onClick={() => setShowModal(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                            >
                                <X size={20} />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div>
                <h3 className="font-bold font-krona text-gray-900 text-base mb-3 px-1">Sports</h3>

                <div className="bg-white rounded-lg overflow-hidden divide-y divide-gray-100">
                    {sports.map((sport) => {
                        const isOpen = expandedSportId === sport.id;
                        return (
                            <div key={sport.id}>
                                {/* En-tête du sport */}
                                <button
                                    onClick={() => toggleSport(sport.id)}
                                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <img src={sport.sportSvg} alt={sport.name} className="w-6 h-6 object-contain" />
                                        <span className="text-sm font-semibold text-gray-900">{sport.name}</span>
                                    </div>
                                    {isOpen ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
                                </button>

                                {/* Panneau déplié */}
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.22 }}
                                            className="overflow-hidden bg-white"
                                        >
                                            {/* Toute l'offre */}
                                            <Link
                                                to={`/${sport.id}/toute-offre`}
                                                className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50"
                                            >
                                                <img src={sport.sportSvg} alt="offre" className="w-6 h-6 object-contain" />
                                                <span className="text-sm font-medium text-gray-800">Toute l'offre</span>
                                            </Link>

                                            {/* Top des compétitions */}
                                            <div className="px-4 pt-3 pb-1">
                                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                                    Top des compétitions
                                                </p>
                                            </div>
                                            <div className="divide-y divide-gray-100">
                                                {sport.topCompetitions.map((comp, i) => (
                                                    <Link
                                                        key={i}
                                                        to={comp.path || `/${sport.id}/competition/${comp.name.toLowerCase().replace(/\s+/g, '-')}`}
                                                        className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50"
                                                    >
                                                        {comp.countryCode
                                                            ? <FlagIcon code={comp.countryCode} size={20} />
                                                            : comp.customIcon
                                                        }
                                                        <span className="text-sm font-medium text-gray-800">{comp.name}</span>
                                                    </Link>
                                                ))}
                                            </div>

                                            {/* Pays (A-Z) */}
                                            <div className="px-4 pt-3 pb-1">
                                                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                                    Pays (A-Z)
                                                </p>
                                            </div>
                                            <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                                                {sport.countries.map((country) => {
                                                    const key = `${sport.id}-${country.countryCode}`;
                                                    const countryOpen = expandedCountryId === key;
                                                    const hasLeagues = country.leagues && country.leagues.length > 0;

                                                    return (
                                                        <div key={key}>
                                                            {hasLeagues ? (
                                                                <button
                                                                    onClick={() => toggleCountry(key)}
                                                                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
                                                                >
                                                                    <div className="flex items-center gap-3">
                                                                        <FlagIcon code={country.countryCode} size={20} />
                                                                        <span className="text-sm font-medium text-gray-800">{country.name}</span>
                                                                    </div>
                                                                    <motion.span
                                                                        animate={{ rotate: countryOpen ? 180 : 0 }}
                                                                        transition={{ duration: 0.2 }}
                                                                        className="text-gray-400"
                                                                    >
                                                                        <ChevronDown size={16} />
                                                                    </motion.span>
                                                                </button>
                                                            ) : (
                                                                <Link
                                                                    to={`/${sport.id}/pays/${country.countryCode}`}
                                                                    className="w-full flex items-center px-4 py-3 hover:bg-gray-50 transition-colors"
                                                                >
                                                                    <div className="flex items-center gap-3">
                                                                        <FlagIcon code={country.countryCode} size={20} />
                                                                        <span className="text-sm font-medium text-gray-800">{country.name}</span>
                                                                    </div>
                                                                </Link>
                                                            )}

                                                            <AnimatePresence>
                                                                {countryOpen && hasLeagues && (
                                                                    <motion.div
                                                                        initial={{ height: 0, opacity: 0 }}
                                                                        animate={{ height: 'auto', opacity: 1 }}
                                                                        exit={{ height: 0, opacity: 0 }}
                                                                        transition={{ duration: 0.18 }}
                                                                        className="overflow-hidden bg-gray-50"
                                                                    >
                                                                        {country.leagues.map((league, idx) => (
                                                                            <button
                                                                                key={idx}
                                                                                onClick={() => handleLeagueClick({
                                                                                    name: league.name,
                                                                                    country: country.name
                                                                                })}
                                                                                className="block w-full text-left pl-16 pr-4 py-2.5 text-xs text-gray-600 hover:text-blue-600 hover:bg-gray-100"
                                                                            >
                                                                                {league.name}
                                                                            </button>
                                                                        ))}
                                                                    </motion.div>
                                                                )}
                                                            </AnimatePresence>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
};

export default SportsMenu;