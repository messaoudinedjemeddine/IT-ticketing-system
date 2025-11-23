export function calculatePriority(title, description) {
    const text = `${title} ${description}`.toLowerCase();

    const highKeywords = ['server', 'down', 'crash', 'urgent', 'critical', 'security', 'fire', 'broken', 'outage'];
    const mediumKeywords = ['slow', 'bug', 'error', 'wifi', 'printer', 'access', 'login', 'email'];

    for (const word of highKeywords) {
        if (text.includes(word)) {
            return 'HIGH';
        }
    }

    for (const word of mediumKeywords) {
        if (text.includes(word)) {
            return 'MEDIUM';
        }
    }

    return 'LOW';
}
