import { Injectable } from '@angular/core';
import {
  CONTACT_EMAIL,
  CONTACT_LINKS,
  CURRENTLY_ITEM_KEYS,
  CV_PATH,
  EXPERIENCE_ITEMS,
  GITHUB_URL,
  INTERESTS,
  LINKEDIN_URL,
  PROJECTS,
  SKILL_GROUPS,
} from '../constants/portfolio.constants';
import { ContactLink } from '../models/contact-link.model';
import { ExperienceItem } from '../models/experience-item.model';
import { Interest } from '../models/interest.model';
import { Project } from '../models/project.model';
import { SkillGroup } from '../models/skill-group.model';

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  readonly email = CONTACT_EMAIL;
  readonly cvPath = CV_PATH;
  readonly githubUrl = GITHUB_URL;
  readonly linkedinUrl = LINKEDIN_URL;

  readonly experience: readonly ExperienceItem[] = EXPERIENCE_ITEMS;
  readonly skills: readonly SkillGroup[] = SKILL_GROUPS;
  readonly interests: readonly Interest[] = INTERESTS;
  readonly currently: readonly string[] = CURRENTLY_ITEM_KEYS;
  readonly contactLinks: readonly ContactLink[] = CONTACT_LINKS;
  readonly projects: readonly Project[] = PROJECTS;
}
