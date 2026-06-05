create table public.ofertas (
  id bigint generated always as identity not null,
  titulo text not null,
  empresa text not null,
  enlace text not null,
  fuente text not null,
  descripcion text null default ''::text,
  estado text not null default 'indexado'::text,
  ubicacion text null,
  salario text null,
  fecha date null,
  stack_tecnologico text[] null default '{}'::text[],
  es_junior boolean null,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  cerrado boolean null default false,
  fecha_cierre timestamp with time zone null,
  ultima_verificacion timestamp with time zone null,
  motivo_rechazo text null default ''::text,
  tipo_contrato text null,
  modalidad text null,
  constraint ofertas_pkey primary key (id),
  constraint ofertas_enlace_key unique (enlace),
  constraint ofertas_estado_check check (
    (
      estado = any (
        array[
          'indexado'::text,
          'leido'::text,
          'analizado'::text,
          'publicado'::text
        ]
      )
    )
  )
) TABLESPACE pg_default;

create index IF not exists idx_ofertas_estado on public.ofertas using btree (estado) TABLESPACE pg_default;

create index IF not exists idx_ofertas_fuente on public.ofertas using btree (fuente) TABLESPACE pg_default;

create index IF not exists idx_ofertas_fecha on public.ofertas using btree (fecha desc) TABLESPACE pg_default;

create index IF not exists idx_ofertas_es_junior on public.ofertas using btree (es_junior) TABLESPACE pg_default
where
  (es_junior is not null);

create index IF not exists idx_ofertas_cerrado on public.ofertas using btree (cerrado) TABLESPACE pg_default;

create index IF not exists idx_ofertas_ultima_verificacion on public.ofertas using btree (ultima_verificacion) TABLESPACE pg_default;

create trigger trigger_updated_at BEFORE
update on ofertas for EACH row
execute FUNCTION actualizar_updated_at ();