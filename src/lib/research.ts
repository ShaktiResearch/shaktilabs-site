import { getCollection, type CollectionEntry } from 'astro:content';

export const mission = 'Efficient AI for limited compute and memory';
export const description = 'ShaktiLabs is an independent research lab based in India. We study low-precision training, memory-efficient inference, and algorithm optimization to make AI practical on commodity and edge hardware.';
export const researcher = { name: 'Shivnath Tathe', website: 'https://shivnathtathe.com/', github: 'https://github.com/shivnathtathe', orcid: 'https://orcid.org/0009-0007-7142-1119', email: 'contact@shivnathtathe.com' };
export const paperPath = (id: string) => `/papers/${id}/`;
export const dateLabel = (date: string) => new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));

type Paper = CollectionEntry<'papers'>;
export type Preprint = Paper & { data: Extract<Paper['data'], { kind: 'preprint' }> };
type Pending = Paper & { data: Extract<Paper['data'], { kind: 'in-progress' }> };
export const isPreprint = (paper: Paper): paper is Preprint => paper.data.kind === 'preprint';

export async function research() {
  const papers = await getCollection('papers');
  return {
    preprints: papers.filter(isPreprint).sort((a, b) => b.data.date.localeCompare(a.data.date)),
    pending: papers.filter((item): item is Pending => item.data.kind === 'in-progress').sort((a, b) => a.data.order - b.data.order),
  };
}

export function bibtex({ id, data }: Preprint) {
  const fields = {
    title: `{${data.title}}`,
    author: data.authors.join(' and '),
    year: data.date.slice(0, 4),
    doi: data.doi,
    url: data.record,
    ...(data.archive === 'arXiv' ? { eprint: data.identifier.replace('arXiv:', ''), archivePrefix: 'arXiv' } : { publisher: 'Zenodo' }),
  };
  return `@misc{${id}-${data.date.slice(0, 4)},\n${Object.entries(fields).map(([key, value]) => `  ${key} = {${value}}`).join(',\n')}\n}\n`;
}
