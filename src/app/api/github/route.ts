import { NextResponse } from "next/server";

export async function GET() {
    try {
        const response = await fetch(
            "https://api.github.com/users/Rahul-codehub/repos?sort=updated&direction=desc&per_page=100",
            {
                headers: {
                    Accept: "application/vnd.github+json",

                    ...(process.env.GITHUB_TOKEN && {
                        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
                    }),
                },

                next: {
                    revalidate: 300,
                },
            }
        );

        if (!response.ok) {
            throw new Error(
                `GitHub API Error: ${response.status}`
            );
        }

        const repos = await response.json();

        const filteredRepos = repos
            .filter(
                (repo: any) =>
                    !repo.fork &&
                    !repo.private
            )
            .map((repo: any) => ({
                id: repo.id,
                name: repo.name,
                description: repo.description,
                html_url: repo.html_url,
                homepage: repo.homepage,
                language: repo.language,
                stargazers_count:
                    repo.stargazers_count,
                topics: repo.topics || [],
                created_at: repo.created_at,
                updated_at: repo.updated_at,
            }));

        return NextResponse.json(filteredRepos);
    } catch (error) {
        console.error(
            "GitHub API Error:",
            error
        );

        return NextResponse.json(
            {
                error:
                    "Failed to fetch GitHub repositories",
            },
            {
                status: 500,
            }
        );
    }
}