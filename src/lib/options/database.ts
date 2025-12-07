import { OptionDefinition, DatabaseType } from '@/types/options';

export const DATABASE_OPTIONS: OptionDefinition<DatabaseType>[] = [
  {
    value: 'sqlite3',
    label: 'SQLite3',
    description: 'デフォルト。軽量で設定不要。開発・小規模アプリに最適。',
    flag: '--database=sqlite3',
    isDefault: true,
  },
  {
    value: 'postgresql',
    label: 'PostgreSQL',
    description: '本番環境で人気。Heroku/Render/Vercel等で標準。JSONBやフルテキスト検索対応。',
    flag: '--database=postgresql',
  },
  {
    value: 'mysql',
    label: 'MySQL',
    description: '広く使われるRDBMS。mysql2 gemを使用。',
    flag: '--database=mysql',
  },
  {
    value: 'trilogy',
    label: 'Trilogy',
    description: 'GitHubが開発したMySQLクライアント。高性能で軽量。',
    flag: '--database=trilogy',
  },
  {
    value: 'mariadb-mysql',
    label: 'MariaDB (mysql2)',
    description: 'MySQLのフォーク。mysql2 gemで接続。',
    flag: '--database=mariadb-mysql',
  },
  {
    value: 'mariadb-trilogy',
    label: 'MariaDB (trilogy)',
    description: 'MySQLのフォーク。trilogy gemで接続。',
    flag: '--database=mariadb-trilogy',
  },
  {
    value: 'oracle',
    label: 'Oracle',
    description: 'エンタープライズ向けデータベース。',
    flag: '--database=oracle',
  },
  {
    value: 'sqlserver',
    label: 'SQL Server',
    description: 'Microsoft SQL Server。',
    flag: '--database=sqlserver',
  },
  {
    value: 'jdbcmysql',
    label: 'JDBC MySQL',
    description: 'JRuby用MySQL接続。',
    flag: '--database=jdbcmysql',
  },
  {
    value: 'jdbcsqlite3',
    label: 'JDBC SQLite3',
    description: 'JRuby用SQLite3接続。',
    flag: '--database=jdbcsqlite3',
  },
  {
    value: 'jdbcpostgresql',
    label: 'JDBC PostgreSQL',
    description: 'JRuby用PostgreSQL接続。',
    flag: '--database=jdbcpostgresql',
  },
  {
    value: 'jdbc',
    label: 'JDBC',
    description: 'JRuby用汎用JDBC接続。',
    flag: '--database=jdbc',
  },
  {
    value: 'none',
    label: 'なし',
    description: 'データベースを使用しない（--skip-active-recordと同等）。',
    flag: '--database=none',
  },
];
