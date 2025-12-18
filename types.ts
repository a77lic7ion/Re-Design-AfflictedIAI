
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface Artifact {
  id: string;
  styleName: string;
  html: string;
  status: 'streaming' | 'complete' | 'error';
  groundingSources?: GroundingSource[];
}

export interface Session {
    id: string;
    prompt: string;
    timestamp: number;
    artifacts: Artifact[];
    groundingSources?: GroundingSource[];
}

export interface ComponentVariation { name: string; html: string; }
export interface LayoutOption { name: string; css: string; previewHtml: string; }
