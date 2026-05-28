## Getting Started

### This project using node js 18.
 
First, install node_modules:

```bash
npm install
```

Second, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000/pcbdefect](http://localhost:3000/pcbdefect) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

To build project:

```bash
npm run build
```

## Note

This project applies for 3 servers, you can changes code in `lib/constants.ts` to rotate among them.

To apply in CVN-VENG, using code for CVN-VENG and comment out code for TL JIG & TS JIG.

```bash
// export const BASE_URL: string = "http://10.0.108.10/api_new/haiapi";
// export const DOCS_PATH_EXPORT = "//10.0.108.10/Website/PCBDefect/docs/Export";
// export const DOCS_PATH_UPLOAD = "//10.0.108.10/Website/PCBDefect/docs/Upload";
// export const DOCS_PATH_IMAGE = "//10.0.108.10/Website/PCBDefect/images";

// export const BASE_URL: string = "http://10.255.153.207/api_new/haiapi";
// export const DOCS_PATH_EXPORT = "//10.255.153.207/Website/PCBDefect/docs/Export";
// export const DOCS_PATH_UPLOAD = "//10.255.153.207/Website/PCBDefect/docs/Upload";
// export const DOCS_PATH_IMAGE = "//10.255.153.207/Website/PCBDefect/images";

export const BASE_URL: string = "http://cvn-veng/api_new/haiapi";
export const DOCS_PATH_EXPORT = "//cvn-veng/Code/PCBDefect/docs/Export";
export const DOCS_PATH_UPLOAD = "//cvn-veng/Code/PCBDefect/docs/Upload";
export const DOCS_PATH_IMAGE = "//cvn-veng/Code/PCBDefect/images";
```

To apply in TL JIG, using code for TL JIG and comment out code for CVN-VENG & TS JIG.

```bash
export const BASE_URL: string = "http://10.0.108.10/api_new/haiapi";
export const DOCS_PATH_EXPORT = "//10.0.108.10/Website/PCBDefect/docs/Export";
export const DOCS_PATH_UPLOAD = "//10.0.108.10/Website/PCBDefect/docs/Upload";
export const DOCS_PATH_IMAGE = "//10.0.108.10/Website/PCBDefect/images";

// export const BASE_URL: string = "http://10.255.153.207/api_new/haiapi";
// export const DOCS_PATH_EXPORT = "//10.255.153.207/Website/PCBDefect/docs/Export";
// export const DOCS_PATH_UPLOAD = "//10.255.153.207/Website/PCBDefect/docs/Upload";
// export const DOCS_PATH_IMAGE = "//10.255.153.207/Website/PCBDefect/images";

// export const BASE_URL: string = "http://cvn-veng/api_new/haiapi";
// export const DOCS_PATH_EXPORT = "//cvn-veng/Code/PCBDefect/docs/Export";
// export const DOCS_PATH_UPLOAD = "//cvn-veng/Code/PCBDefect/docs/Upload";
// export const DOCS_PATH_IMAGE = "//cvn-veng/Code/PCBDefect/images";
```

To apply in TS JIG, using code for TS JIG and comment out code for CVN-VENG & TL JIG.

```bash
// export const BASE_URL: string = "http://10.0.108.10/api_new/haiapi";
// export const DOCS_PATH_EXPORT = "//10.0.108.10/Website/PCBDefect/docs/Export";
// export const DOCS_PATH_UPLOAD = "//10.0.108.10/Website/PCBDefect/docs/Upload";
// export const DOCS_PATH_IMAGE = "//10.0.108.10/Website/PCBDefect/images";

export const BASE_URL: string = "http://10.255.153.207/api_new/haiapi";
export const DOCS_PATH_EXPORT = "//10.255.153.207/Website/PCBDefect/docs/Export";
export const DOCS_PATH_UPLOAD = "//10.255.153.207/Website/PCBDefect/docs/Upload";
export const DOCS_PATH_IMAGE = "//10.255.153.207/Website/PCBDefect/images";

// export const BASE_URL: string = "http://cvn-veng/api_new/haiapi";
// export const DOCS_PATH_EXPORT = "//cvn-veng/Code/PCBDefect/docs/Export";
// export const DOCS_PATH_UPLOAD = "//cvn-veng/Code/PCBDefect/docs/Upload";
// export const DOCS_PATH_IMAGE = "//cvn-veng/Code/PCBDefect/images";
```