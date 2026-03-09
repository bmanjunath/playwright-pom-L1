import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { UserData } from '../types/userDataTypes';

export function readDataFromExcel(fileName: string): UserData[] {

    const filePath = path.resolve(__dirname, '..', 'test-data', fileName);

    console.log('File path is --->', filePath);

    const fileContent = fs.readFileSync(filePath, 'utf-8');

    const records = parse(fileContent, {
        columns: true,      // use header row
        skip_empty_lines: true,
        trim: true
    });

    return records.map((row: any) => {

        return {
            testcase: row.testcase,
            name: row.name,
            email: row.email,
            phone: row.phone,
            address: row.address,
            gender: row.gender,
            days: row.days
                ? row.days.split(',').map((d: string) => d.trim())
                : [],
            country: row.country,
            colour: row.colour,
            date1: row.date1,
            date2: {
                month: row.date2_month,
                year: row.date2_year,
                day: row.date2_day
            },
            singlefile: row.singlefile,
            multifile: row.multifile
            ? row.multifile.split('|').map((f:string) => f.trim())
            : [],
            tablevalidation: row.tablevalidation
        } as UserData;

    });
}
