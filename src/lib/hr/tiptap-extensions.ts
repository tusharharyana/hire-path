// Tiptap extension set for the HirePath topic editor.
// Includes the starter kit (bold, italic, underline, strikethrough, inline
// code, code blocks, headings, bullet/ordered lists, blockquote, horizontal
// rule, links) plus highlight, table (table, rows, cells, header),
// image and text style (color/background/font).
import StarterKit from "@tiptap/starter-kit";
import { Highlight } from "@tiptap/extension-highlight";
import { Table, TableRow, TableCell, TableHeader } from "@tiptap/extension-table";
import { Image } from "@tiptap/extension-image";
import { TextStyle, Color, BackgroundColor } from "@tiptap/extension-text-style";

export const tiptapExtensions = [
  StarterKit,
  Highlight,
  Table,
  TableRow,
  TableCell,
  TableHeader,
  Image,
  TextStyle,
  Color,
  BackgroundColor,
];
