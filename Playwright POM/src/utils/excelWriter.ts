import * as XLSX from 'xlsx';
import path from 'path';

type ExecutionStatus = 'SUCCESS' | 'FAILURE';

export function writeResults(fileName: string, status: ExecutionStatus) {

    const filePath = path.resolve(process.cwd(), fileName);

    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets['formtestdata'];

    sheet['F2'] = { t: 's', v: status };

    XLSX.writeFile(workbook, filePath);
}
