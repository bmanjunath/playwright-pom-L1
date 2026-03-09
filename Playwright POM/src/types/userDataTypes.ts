export interface UserData {
    testcase: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    gender: 'Male' | 'Female';
    days: string[];
    country: string;
    colour: string;
    date1: string;
    date2:{
        month: string;
        year: string;
        day: string;
    };
    singlefile: string;
    multifile: string;
    tablevalidation: string;
}
