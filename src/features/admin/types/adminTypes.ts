export type AdminStats = {
    users: {
        supervisors: number;
        engineers: number;
    };
    invitations: {
        pending: number;
        expired: number;
    };
    clients: {
        active: number;
        activeSites: number;
    };
    services: {
        total: number;
        finished: number;
        cancelled: number;
    };
}

export type ServicesPeriod = {
    from?: Date;
    to?: Date;
    monthOnlyIndex?: number;
}
