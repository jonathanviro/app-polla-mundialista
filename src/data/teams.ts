import type { Team } from '../types';

export const allTeams: Team[] = [
  { id: 'mex', name: 'México', flag: '🇲🇽' },
  { id: 'rsa', name: 'Sudáfica', flag: '🇿🇦' },
  { id: 'kor', name: 'República de Corea', flag: '🇰🇷' },
  { id: 'cze', name: 'República Checa', flag: '🇨🇿' },
  { id: 'can', name: 'Canadá', flag: '🇨🇦' },
  { id: 'bih', name: 'Bosnia y Herzegovina', flag: '🇧🇦' },
  { id: 'qat', name: 'Catar', flag: '🇶🇦' },
  { id: 'sui', name: 'Suiza', flag: '🇨🇭' },
  { id: 'bra', name: 'Brasil', flag: '🇧🇷' },
  { id: 'mar', name: 'Marruecos', flag: '🇲🇦' },
  { id: 'hai', name: 'Haití', flag: '🇭🇹' },
  { id: 'sco', name: 'Escocia', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
  { id: 'usa', name: 'Estados Unidos', flag: '🇺🇸' },
  { id: 'par', name: 'Paraguay', flag: '🇵🇾' },
  { id: 'aus', name: 'Australia', flag: '🇦🇺' },
  { id: 'tur', name: 'Turquía', flag: '🇹🇷' },
  { id: 'ger', name: 'Alemania', flag: '🇩🇪' },
  { id: 'cuw', name: 'Curazao', flag: '🇨🇼' },
  { id: 'civ', name: 'Costa de Marfil', flag: '🇨🇮' },
  { id: 'ecu', name: 'Ecuador', flag: '🇪🇨' },
  { id: 'ned', name: 'Países Bajos', flag: '🇳🇱' },
  { id: 'jpn', name: 'Japón', flag: '🇯🇵' },
  { id: 'swe', name: 'Suecia', flag: '🇸🇪' },
  { id: 'tun', name: 'Túnez', flag: '🇹🇳' },
  { id: 'bel', name: 'Bélgica', flag: '🇧🇪' },
  { id: 'egy', name: 'Egipto', flag: '🇪🇬' },
  { id: 'iri', name: 'Irán', flag: '🇮🇷' },
  { id: 'nzl', name: 'Nueva Zelanda', flag: '🇳🇿' },
  { id: 'esp', name: 'España', flag: '🇪🇸' },
  { id: 'cpv', name: 'Cabo Verde', flag: '🇨🇻' },
  { id: 'ksa', name: 'Arabia Saudita', flag: '🇸🇦' },
  { id: 'uru', name: 'Uruguay', flag: '🇺🇾' },
  { id: 'fra', name: 'Francia', flag: '🇫🇷' },
  { id: 'sen', name: 'Senegal', flag: '🇸🇳' },
  { id: 'irq', name: 'Irak', flag: '🇮🇶' },
  { id: 'nor', name: 'Noruega', flag: '🇳🇴' },
  { id: 'arg', name: 'Argentina', flag: '🇦🇷' },
  { id: 'alg', name: 'Argelia', flag: '🇩🇿' },
  { id: 'aut', name: 'Austria', flag: '🇦🇹' },
  { id: 'jor', name: 'Jordania', flag: '🇯🇴' },
  { id: 'por', name: 'Portugal', flag: '🇵🇹' },
  { id: 'cod', name: 'RD del Congo', flag: '🇨🇩' },
  { id: 'uzb', name: 'Uzbekistán', flag: '🇺🇿' },
  { id: 'col', name: 'Colombia', flag: '🇨🇴' },
  { id: 'eng', name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 'cro', name: 'Croacia', flag: '🇭🇷' },
  { id: 'gha', name: 'Ghana', flag: '🇬🇭' },
  { id: 'pan', name: 'Panamá', flag: '🇵🇦' },
  { id: 'srb', name: 'Serbia', flag: '🇷🇸' },
  { id: 'pol', name: 'Polonia', flag: '🇵🇱' },
  { id: 'cdm', name: 'CDM', flag: '🇪🇨' },
];

export const groupPhaseTeams = allTeams;

export const ecuadorTeams = [
  { id: 'cdm', name: 'CDM' },
  { id: 'ecu', name: 'Ecuador' },
  { id: 'cuw', name: 'Curazao' },
  { id: 'ger', name: 'Alemania' },
];

export const getTeamById = (id: string): Team | undefined => 
  allTeams.find(t => t.id === id);

export const getTeamsByIds = (ids: string[]): Team[] => 
  ids.map(id => getTeamById(id)).filter((t): t is Team => t !== undefined);
