const GITHUB_TOKEN = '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';

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  created_at: string;
  updated_at: string;
  topics: string[];
  homepage: string | null;
  fork: boolean;
  private: boolean;
}

export interface GitHubUser {
  login: string;
  id: number;
  name: string | null;
  email: string | null;
  bio: string | null;
  location: string | null;
  company: string | null;
  blog: string | null;
  avatar_url: string;
  html_url: string;
  followers: number;
  following: number;
  public_repos: number;
  created_at: string;
  updated_at: string;
}

export const githubService = {
  async getRepositories(): Promise<GitHubRepo[]> {
    try {
      const response = await fetch('https://api.github.com/user/repos?per_page=100&sort=updated&direction=desc', {
        headers: {
          'Authorization': `token ${GITHUB_TOKEN}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const repos = await response.json();
      return repos.filter((repo: GitHubRepo) => !repo.fork && !repo.private);
    } catch (error) {
      console.error('Error fetching GitHub repositories:', error);
      return [];
    }
  },

  async getUserProfile() {
    try {
      const response = await fetch('https://api.github.com/user', {
        headers: {
          'Authorization': `token ${GITHUB_TOKEN}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching GitHub user profile:', error);
      return null;
    }
  }
};
