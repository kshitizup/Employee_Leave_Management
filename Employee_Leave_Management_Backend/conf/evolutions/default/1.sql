# --- Created by Ebean DDL
# To stop Ebean DDL generation, remove this comment and start using Evolutions

# --- !Ups

create table user (
  id                            bigint auto_increment not null,
  first_name                    varchar(255),
  last_name                     varchar(255),
  email                         varchar(255),
  password                      varchar(255),
  role                          varchar(8),
  first_login                   tinyint(1) default 0,
  office_id                     bigint,
  manager_id                    bigint,
  created_at                    datetime(6) not null,
  updated_at                    datetime(6) not null,
  constraint ck_user_role check (role in ('ADMIN','MANAGER','EMPLOYEE')),
  constraint pk_user primary key (id)
);

create table leave_balance (
  id                            bigint auto_increment not null,
  employee_id                   bigint,
  leave_policy_id               bigint,
  total_leaves                  integer,
  used_leaves                   integer,
  created_at                    datetime(6) not null,
  updated_at                    datetime(6) not null,
  constraint pk_leave_balance primary key (id)
);

create table leave_policy (
  id                            bigint auto_increment not null,
  name                          varchar(255),
  total_leaves                  integer,
  office_id                     bigint,
  created_at                    datetime(6) not null,
  updated_at                    datetime(6) not null,
  constraint pk_leave_policy primary key (id)
);

create table leave_request (
  id                            bigint auto_increment not null,
  employee_id                   bigint,
  leave_policy_id               bigint,
  from_date                     date,
  to_date                       date,
  reason                        varchar(255),
  status                        varchar(8),
  manager_id                    bigint,
  manager_comment               varchar(255),
  decision_date                 date,
  created_at                    datetime(6) not null,
  updated_at                    datetime(6) not null,
  constraint ck_leave_request_status check (status in ('PENDING','APPROVED','REJECTED')),
  constraint pk_leave_request primary key (id)
);

create table office (
  id                            bigint auto_increment not null,
  name                          varchar(255),
  location                      varchar(255),
  created_at                    datetime(6) not null,
  updated_at                    datetime(6) not null,
  constraint pk_office primary key (id)
);

alter table user add constraint fk_user_office_id foreign key (office_id) references office (id) on delete restrict on update restrict;
create index ix_user_office_id on user (office_id);

alter table user add constraint fk_user_manager_id foreign key (manager_id) references user (id) on delete restrict on update restrict;
create index ix_user_manager_id on user (manager_id);

alter table leave_balance add constraint fk_leave_balance_employee_id foreign key (employee_id) references user (id) on delete restrict on update restrict;
create index ix_leave_balance_employee_id on leave_balance (employee_id);

alter table leave_balance add constraint fk_leave_balance_leave_policy_id foreign key (leave_policy_id) references leave_policy (id) on delete restrict on update restrict;
create index ix_leave_balance_leave_policy_id on leave_balance (leave_policy_id);

alter table leave_policy add constraint fk_leave_policy_office_id foreign key (office_id) references office (id) on delete restrict on update restrict;
create index ix_leave_policy_office_id on leave_policy (office_id);

alter table leave_request add constraint fk_leave_request_employee_id foreign key (employee_id) references user (id) on delete restrict on update restrict;
create index ix_leave_request_employee_id on leave_request (employee_id);

alter table leave_request add constraint fk_leave_request_leave_policy_id foreign key (leave_policy_id) references leave_policy (id) on delete restrict on update restrict;
create index ix_leave_request_leave_policy_id on leave_request (leave_policy_id);

alter table leave_request add constraint fk_leave_request_manager_id foreign key (manager_id) references user (id) on delete restrict on update restrict;
create index ix_leave_request_manager_id on leave_request (manager_id);


# --- !Downs

alter table user drop foreign key fk_user_office_id;
drop index ix_user_office_id on user;

alter table user drop foreign key fk_user_manager_id;
drop index ix_user_manager_id on user;

alter table leave_balance drop foreign key fk_leave_balance_employee_id;
drop index ix_leave_balance_employee_id on leave_balance;

alter table leave_balance drop foreign key fk_leave_balance_leave_policy_id;
drop index ix_leave_balance_leave_policy_id on leave_balance;

alter table leave_policy drop foreign key fk_leave_policy_office_id;
drop index ix_leave_policy_office_id on leave_policy;

alter table leave_request drop foreign key fk_leave_request_employee_id;
drop index ix_leave_request_employee_id on leave_request;

alter table leave_request drop foreign key fk_leave_request_leave_policy_id;
drop index ix_leave_request_leave_policy_id on leave_request;

alter table leave_request drop foreign key fk_leave_request_manager_id;
drop index ix_leave_request_manager_id on leave_request;

drop table if exists user;

drop table if exists leave_balance;

drop table if exists leave_policy;

drop table if exists leave_request;

drop table if exists office;

